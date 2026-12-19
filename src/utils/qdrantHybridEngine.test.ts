import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateDenseVector,
  cosineSimilarity,
  extractSparseTerms,
  splitDocumentIntoChunks,
  QdrantMemoryCollection
} from './qdrantHybridEngine';

test('generateDenseVector returns normalized vector of requested length', () => {
  const vec = generateDenseVector('KARE R2024 attendance policy 75 percent', 64);
  assert.equal(vec.length, 64);
  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0));
  assert.ok(Math.abs(norm - 1) < 1e-6, `Expected unit norm, got ${norm}`);
});

test('cosineSimilarity returns 1 for identical vectors and 0 for empty vectors', () => {
  const vec = generateDenseVector('design and analysis of algorithms');
  assert.ok(Math.abs(cosineSimilarity(vec, vec) - 1) < 1e-6);
  assert.equal(cosineSimilarity([], []), 0);
});

test('extractSparseTerms counts tokens longer than 2 chars case-insensitively', () => {
  const terms = extractSparseTerms('DAA is fun. DAA algorithms are cool!');
  assert.equal(terms.daa, 2);
  assert.equal(terms.algorithms, 1);
  assert.equal(terms.is, undefined);
});

test('splitDocumentIntoChunks keeps full timetable overview chunk', () => {
  const doc = 'Monday: 09:00 OS\n\nTuesday: 10:00 DAA';
  const chunks = splitDocumentIntoChunks(doc);
  assert.ok(chunks.length >= 2);
  assert.equal(chunks[0], doc);
});

test('QdrantMemoryCollection hybridSearch ranks matching document highest', () => {
  const store = new QdrantMemoryCollection('test_kare');
  const count = store.indexDocuments([
    {
      id: 'doc-att',
      title: 'Attendance Policy R2024',
      category: 'Academic Regulation',
      targetYear: 'All Years',
      author: 'Dean',
      tags: ['attendance', '75%'],
      uploadedAt: '01/01/2026',
      fileSize: '2 KB',
      content: 'Minimum mandatory attendance is 75% aggregate to appear for End Semester Examinations.'
    },
    {
      id: 'doc-lab',
      title: 'Deep Learning Lab Schedule',
      category: 'Lab Manual',
      targetYear: 'Year 3',
      author: 'CSE',
      tags: ['pytorch', 'gpu'],
      uploadedAt: '01/01/2026',
      fileSize: '2 KB',
      content: 'Deep Learning Lab uses PyTorch on RTX 4080 workstations inside Room CB-204 every Friday morning.'
    }
  ]);

  assert.ok(count >= 4);
  const results = store.hybridSearch('attendance minimum mandatory');
  assert.ok(results.length > 0);
  assert.equal(results[0].point.payload.docId, 'doc-att');
});
