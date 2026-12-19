import { KnowledgeDocument } from '../data/curriculumKnowledge';
import { qdrantStore, QdrantPoint, HybridSearchResult, splitDocumentIntoChunks } from './qdrantHybridEngine';

export interface KnowledgeChunk {
  id: string;
  docId: string;
  docTitle: string;
  category: string;
  targetYear: string;
  author: string;
  text: string;
  denseScore?: number;
  sparseScore?: number;
  hybridScore?: number;
}

// Chunks a document into semantic sections
export function chunkDocument(doc: KnowledgeDocument): KnowledgeChunk[] {
  const sections = splitDocumentIntoChunks(doc.content);
  return sections.map((sec, idx) => ({
    id: `${doc.id}-chunk-${idx + 1}`,
    docId: doc.id,
    docTitle: doc.title,
    category: doc.category,
    targetYear: doc.targetYear,
    author: doc.author,
    text: sec.trim()
  }));
}

let lastDocsHash = '';

function getDocumentsHash(documents: KnowledgeDocument[]): string {
  return `${documents.length}-${documents.map((d) => d.id + d.title.length).join(',')}`;
}

// Retrieve top-K relevant chunks using Qdrant Hybrid Search (Dense Vector + BM25 Lexical)
export function retrieveRelevantChunks(
  query: string,
  documents: KnowledgeDocument[],
  topK: number = 4
): KnowledgeChunk[] {
  const currentHash = getDocumentsHash(documents);
  if (currentHash !== lastDocsHash) {
    qdrantStore.indexDocuments(documents);
    lastDocsHash = currentHash;
  }

  const hybridResults: HybridSearchResult[] = qdrantStore.hybridSearch(query, {
    limit: topK,
    alpha: 0.65 // 65% dense vector semantics + 35% exact keyword BM25 match
  });

  return hybridResults.map((r) => ({
    id: r.point.id,
    docId: r.point.payload.docId,
    docTitle: r.point.payload.docTitle,
    category: r.point.payload.category,
    targetYear: r.point.payload.targetYear,
    author: r.point.payload.author,
    text: r.point.payload.text,
    denseScore: r.denseScore,
    sparseScore: r.sparseScore,
    hybridScore: r.hybridScore
  }));
}

// Formats chunks into RAG context string without revealing document titles or metadata
export function formatRagContext(chunks: KnowledgeChunk[]): string {
  if (chunks.length === 0) return 'No direct curriculum material matched.';

  return chunks
    .map(
      (c, idx) =>
        `[Curriculum Excerpt #${idx + 1}]:\n${c.text}`
    )
    .join('\n\n---\n\n');
}
