import { KnowledgeDocument } from '../data/curriculumKnowledge';

export interface QdrantPoint {
  id: string;
  vector: number[]; // Dense embedding vector
  sparseTerms: Record<string, number>; // Sparse BM25 term frequencies
  payload: {
    docId: string;
    docTitle: string;
    category: string;
    targetYear: string;
    author: string;
    text: string;
    tags?: string[];
  };
}

export interface HybridSearchResult {
  point: QdrantPoint;
  denseScore: number;
  sparseScore: number;
  hybridScore: number;
}

// 64-dimensional semantic term hash vector generator (fast in-memory dense embedding)
export function generateDenseVector(text: string, dimensions: number = 64): number[] {
  const vector = new Array(dimensions).fill(0);
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  if (words.length === 0) return vector;

  words.forEach((word, index) => {
    let hash = 0;
    for (let i = 0; i < word.length; i++) {
      hash = (hash << 5) - hash + word.charCodeAt(i);
      hash |= 0;
    }
    const bucket = Math.abs(hash) % dimensions;
    // Position-weighted frequency
    vector[bucket] += 1 + 0.1 * (index % 5);

    // Also hash bigrams for sequence semantics
    if (index > 0) {
      const prev = words[index - 1];
      let biHash = 0;
      for (let j = 0; j < prev.length; j++) biHash = (biHash << 5) - biHash + prev.charCodeAt(j);
      for (let j = 0; j < word.length; j++) biHash = (biHash << 5) - biHash + word.charCodeAt(j);
      const biBucket = Math.abs(biHash) % dimensions;
      vector[biBucket] += 1.5;
    }
  });

  // L2 Normalize
  let norm = 0;
  for (let i = 0; i < dimensions; i++) norm += vector[i] * vector[i];
  norm = Math.sqrt(norm);
  if (norm > 0) {
    for (let i = 0; i < dimensions; i++) vector[i] /= norm;
  }

  return vector;
}

// Cosine similarity between two dense vectors
export function cosineSimilarity(v1: number[], v2: number[]): number {
  if (v1.length !== v2.length || v1.length === 0) return 0;
  let dot = 0;
  for (let i = 0; i < v1.length; i++) {
    dot += v1[i] * v2[i];
  }
  return Math.max(0, dot);
}

// Extract sparse terms with term frequencies
export function extractSparseTerms(text: string): Record<string, number> {
  const terms: Record<string, number> = {};
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  words.forEach((w) => {
    terms[w] = (terms[w] || 0) + 1;
  });

  return terms;
}

// Helper to split document content into semantic chunks (paragraphs, bullet points, or sliding windows)
export function splitDocumentIntoChunks(content: string, maxWordsPerChunk: number = 220): string[] {
  if (!content || !content.trim()) return [];

  const contentLower = content.toLowerCase();
  const isTimetable =
    contentLower.includes('monday') ||
    contentLower.includes('tuesday') ||
    contentLower.includes('period') ||
    contentLower.includes('timetable') ||
    contentLower.includes('class schedule');

  // For timetables, always ensure the full complete schedule is included as an overarching chunk
  const chunks: string[] = [];
  if (isTimetable) {
    chunks.push(content.trim());
  }

  const rawParagraphs = content
    .split(/\n\s*\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 10);

  for (const para of rawParagraphs) {
    const words = para.split(/\s+/);
    if (words.length <= maxWordsPerChunk) {
      if (!isTimetable || !chunks.includes(para)) {
        chunks.push(para);
      }
    } else {
      // Split large paragraphs into smaller sliding windows
      for (let i = 0; i < words.length; i += maxWordsPerChunk - 30) {
        const slice = words.slice(i, i + maxWordsPerChunk).join(' ');
        if (slice.trim().length > 15) {
          chunks.push(slice.trim());
        }
      }
    }
  }

  // If splitting by double newlines yielded only 1 chunk or nothing, split by single lines / bullet points
  if (chunks.length <= (isTimetable ? 1 : 0)) {
    const lines = content.split('\n').map((l) => l.trim()).filter((l) => l.length > 5);
    if (lines.length > 1) {
      let currentChunk: string[] = [];
      let currentWordCount = 0;
      for (const line of lines) {
        const lineWords = line.split(/\s+/).length;
        if (currentWordCount + lineWords > maxWordsPerChunk && currentChunk.length > 0) {
          chunks.push(currentChunk.join('\n'));
          currentChunk = [line];
          currentWordCount = lineWords;
        } else {
          currentChunk.push(line);
          currentWordCount += lineWords;
        }
      }
      if (currentChunk.length > 0) {
        chunks.push(currentChunk.join('\n'));
      }
    }
  }

  // Always ensure at least the full content or first segment is included
  if (chunks.length === 0 && content.trim().length > 0) {
    chunks.push(content.trim().slice(0, 1500));
  }

  return Array.from(new Set(chunks));
}

// In-Memory Qdrant Hybrid Collection implementation
export class QdrantMemoryCollection {
  private points: Map<string, QdrantPoint> = new Map();
  private docFrequencies: Map<string, number> = new Map();
  private avgDocLength: number = 0;

  constructor(public collectionName: string = 'kare_academic_knowledge') {}

  // Index knowledge documents into Qdrant collection points
  public indexDocuments(documents: KnowledgeDocument[]): number {
    this.points.clear();
    this.docFrequencies.clear();

    let totalLength = 0;
    let chunkCount = 0;

    documents.forEach((doc) => {
      // 1. Always create a high-priority Overview chunk for the document
      const overviewText = `[Document: ${doc.title} | Category: ${doc.category} | Target: ${doc.targetYear}]\nSummary: ${doc.content.slice(0, 450)}`;
      const overviewId = `${doc.id}-overview`;
      const overviewDense = generateDenseVector(`${doc.title} ${doc.category} ${doc.tags.join(' ')} ${overviewText}`);
      const overviewSparse = extractSparseTerms(`${doc.title} ${doc.category} ${doc.tags.join(' ')} ${overviewText}`);

      this.points.set(overviewId, {
        id: overviewId,
        vector: overviewDense,
        sparseTerms: overviewSparse,
        payload: {
          docId: doc.id,
          docTitle: doc.title,
          category: doc.category,
          targetYear: doc.targetYear,
          author: doc.author,
          text: overviewText,
          tags: doc.tags
        }
      });

      // 2. Chunk document into semantic sections
      const sections = splitDocumentIntoChunks(doc.content);

      sections.forEach((section, idx) => {
        const chunkId = `${doc.id}-pt-${idx + 1}`;
        const denseVector = generateDenseVector(`${doc.title} ${doc.category} ${section}`);
        const sparseTerms = extractSparseTerms(`${doc.title} ${section}`);

        const point: QdrantPoint = {
          id: chunkId,
          vector: denseVector,
          sparseTerms,
          payload: {
            docId: doc.id,
            docTitle: doc.title,
            category: doc.category,
            targetYear: doc.targetYear,
            author: doc.author,
            text: section.trim(),
            tags: doc.tags
          }
        };

        this.points.set(chunkId, point);

        // Track DF
        Object.keys(sparseTerms).forEach((term) => {
          this.docFrequencies.set(term, (this.docFrequencies.get(term) || 0) + 1);
        });

        totalLength += Object.values(sparseTerms).reduce((a, b) => a + b, 0);
        chunkCount++;
      });
    });

    this.avgDocLength = chunkCount > 0 ? totalLength / chunkCount : 50;
    return this.points.size;
  }

  // Calculate BM25 score for sparse lexical matching
  private calculateBM25Score(queryTerms: string[], point: QdrantPoint): number {
    const k1 = 1.5;
    const b = 0.75;
    const N = Math.max(1, this.points.size);
    const docLength = Object.values(point.sparseTerms).reduce((a, b) => a + b, 0);

    let score = 0;

    queryTerms.forEach((term) => {
      const tf = point.sparseTerms[term] || 0;
      if (tf > 0) {
        const df = this.docFrequencies.get(term) || 1;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const num = tf * (k1 + 1);
        const den = tf + k1 * (1 - b + b * (docLength / (this.avgDocLength || 1)));
        score += idf * (num / den);
      }
    });

    return score;
  }

  // Hybrid Search: Convex combination of dense cosine similarity and sparse BM25
  // alpha = 0.65 (65% dense semantic, 35% exact sparse keyword match)
  public hybridSearch(
    query: string,
    options: {
      limit?: number;
      alpha?: number;
      filterCategory?: string;
    } = {}
  ): HybridSearchResult[] {
    const limit = options.limit || 4;
    const alpha = options.alpha !== undefined ? options.alpha : 0.65;

    const queryVector = generateDenseVector(query);
    const queryTerms = query
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2);

    const candidates: HybridSearchResult[] = [];

    // First pass: compute dense & sparse scores
    let maxSparse = 0;
    this.points.forEach((point) => {
      if (options.filterCategory && point.payload.category !== options.filterCategory) {
        return;
      }

      const denseScore = cosineSimilarity(queryVector, point.vector);
      const sparseScore = this.calculateBM25Score(queryTerms, point);
      if (sparseScore > maxSparse) maxSparse = sparseScore;

      candidates.push({
        point,
        denseScore,
        sparseScore,
        hybridScore: 0
      });
    });

    // Normalize sparse scores to [0, 1] and compute hybrid fusion
    const normSparseFactor = maxSparse > 0 ? 1 / maxSparse : 1;

    candidates.forEach((c) => {
      const normSparse = c.sparseScore * normSparseFactor;
      // Convex combination (Qdrant hybrid fusion formula)
      c.hybridScore = alpha * c.denseScore + (1 - alpha) * normSparse;
    });

    // Sort descending by hybrid score
    candidates.sort((a, b) => b.hybridScore - a.hybridScore);

    // Filter positive hits
    const results = candidates.filter((c) => c.hybridScore > 0.05).slice(0, limit);

    // If query has zero hits, return top 2 general regulation chunks
    if (results.length === 0 && candidates.length > 0) {
      return candidates.slice(0, 2);
    }

    return results;
  }

  public getPointCount(): number {
    return this.points.size;
  }
}

// Global Qdrant Collection Instance
export const qdrantStore = new QdrantMemoryCollection();
