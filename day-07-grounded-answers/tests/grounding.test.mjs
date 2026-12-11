import assert from 'node:assert/strict';
import test from 'node:test';
import { loadLibrary, simulate, verifyCitation } from '../simulate.mjs';

const documents = loadLibrary();

test('G1 selects Standard despite the identical Pilot title and cites its passage', () => {
  const result = simulate('G1', documents);
  assert.equal(documents[0].title, documents[1].title);
  assert.equal(result.status, 'answered');
  assert.match(result.answer, /Standard.*Cedar queue/);
  assert.doesNotMatch(result.answer, /Birch/);
  assert.equal(result.citations.length, 1);
  assert.equal(result.citations[0].documentId, 'AST-STD-GUIDE');
  assert.ok(verifyCitation(result.citations[0], documents));
});

test('G2 identifies the content gap without borrowing an approval duration', () => {
  const result = simulate('G2', documents);
  assert.equal(result.status, 'missing-evidence');
  assert.equal(result.gap, 'content');
  assert.equal(result.answer, 'The available sources do not establish the retention period.');
  assert.deepEqual(result.citations, []);
});

test('G3 retains both Standard values, their citations, and unresolved precedence', () => {
  const result = simulate('G3', documents);
  assert.equal(result.status, 'conflicting-evidence');
  assert.match(result.answer, /two business days/);
  assert.match(result.answer, /five business days/);
  assert.match(result.answer, /authoritative window is unresolved/);
  assert.match(result.answer, /content owner/);
  assert.doesNotMatch(result.answer, /one business day/);
  const valueReferences = result.citations.filter(reference => reference.section === 'Approval window');
  assert.deepEqual(valueReferences.map(reference => reference.documentId).sort(),
    ['AST-STD-CHECKLIST', 'AST-STD-GUIDE']);
  assert.ok(result.citations.every(reference => verifyCitation(reference, documents)));
});

test('a missing conflicting document is a scope gap, not missing content or resolved evidence', () => {
  const incomplete = documents.filter(document => document.id !== 'AST-STD-CHECKLIST');
  for (const caseId of ['G1', 'G2', 'G3']) {
    const result = simulate(caseId, incomplete);
    assert.equal(result.status, 'retrieval-unavailable');
    assert.equal(result.gap, 'retrieval-scope');
    assert.deepEqual(result.citations, []);
  }
});

test('citations reject wrong same-title documents, fabricated paths, and unsupported quotes', () => {
  const reference = simulate('G1', documents).citations[0];
  assert.equal(verifyCitation({ ...reference, documentId: 'AST-PILOT-GUIDE' }, documents), false);
  assert.equal(verifyCitation({ ...reference, path: 'fixtures/invented.md' }, documents), false);
  assert.equal(verifyCitation({ ...reference, quote: 'Records are retained for 30 days.' }, documents), false);
});

test('answers come from source passages, not hardcoded Cedar output', () => {
  const modified = documents.map(document => ({
    ...document, text: document.text.replace('Cedar queue', 'Maple queue'),
  }));
  const result = simulate('G1', modified);
  assert.match(result.answer, /Maple queue/);
  assert.doesNotMatch(result.answer, /Cedar/);
  assert.ok(verifyCitation(result.citations[0], modified));
});

test('changed retention or precedence evidence requires review instead of stale uncertainty', () => {
  const withRetention = documents.map(document => ({
    ...document, text: `${document.text}\nRecords are retained for 30 days.\n`,
  }));
  assert.throws(() => simulate('G2', withRetention), /retention evidence added/);
  const withPrecedence = documents.map(document => ({
    ...document,
    text: document.text.replace('Neither document supersedes the other.', 'This checklist supersedes the guide.'),
  }));
  assert.throws(() => simulate('G3', withPrecedence), /precedence evidence changed/);
});
