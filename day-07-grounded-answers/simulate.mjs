import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('./', import.meta.url);
const files = ['standard-guide.md', 'pilot-guide.md', 'standard-checklist.md'];
const requiredIds = ['AST-STD-GUIDE', 'AST-PILOT-GUIDE', 'AST-STD-CHECKLIST'];
const normalize = text => text.replace(/\s+/g, ' ').trim();

export function loadLibrary() {
  return files.map(file => {
    const text = readFileSync(new URL(`fixtures/${file}`, root), 'utf8');
    const metadata = key => {
      const value = text.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1];
      if (!value) throw new Error(`${file}: missing ${key}`);
      return value.trim();
    };
    return {
      id: metadata('Document ID'),
      cohort: metadata('Cohort'),
      title: text.split(/\r?\n/)[0].replace(/^# /, ''),
      path: `fixtures/${file}`,
      sha256: createHash('sha256').update(text).digest('hex'),
      text,
    };
  });
}

function section(document, heading) {
  const marker = `## ${heading}`;
  const lines = document.text.split(/\r?\n/);
  const start = lines.indexOf(marker);
  if (start < 0) return '';
  const end = lines.findIndex((line, index) => index > start && line.startsWith('## '));
  return normalize(lines.slice(start + 1, end < 0 ? undefined : end).join('\n'));
}

function citation(document, heading) {
  const quote = section(document, heading);
  if (!quote) throw new Error(`${document.path}: missing passage ${heading}`);
  return { documentId: document.id, path: document.path, section: heading, quote };
}

export function verifyCitation(reference, documents) {
  const source = documents.find(document =>
    document.id === reference.documentId && document.path === reference.path);
  return Boolean(source && reference.quote &&
    section(source, reference.section) === reference.quote);
}

export function simulate(caseId, documents = loadLibrary()) {
  if (!['G1', 'G2', 'G3'].includes(caseId)) {
    throw new Error(`Unknown simulation case: ${caseId}`);
  }
  const ids = documents.map(document => document.id);
  if (ids.length !== requiredIds.length ||
      requiredIds.some(id => ids.filter(value => value === id).length !== 1)) {
    return {
      caseId,
      status: 'retrieval-unavailable',
      gap: 'retrieval-scope',
      answer: 'The complete configured fixture collection is unavailable; no evidence conclusion can be drawn.',
      citations: [],
    };
  }
  const standard = documents.filter(document => document.cohort === 'Standard');
  if (standard.length !== 2) throw new Error('Fixture cohorts changed; review the test oracle.');

  if (caseId === 'G1') {
    const matches = standard.filter(document => section(document, 'Intake location'));
    if (matches.length !== 1) throw new Error('Intake evidence changed; review the test oracle.');
    const reference = citation(matches[0], 'Intake location');
    return {
      caseId, status: 'answered', gap: null,
      answer: reference.quote,
      citations: [reference],
    };
  }
  if (caseId === 'G2') {
    // This bounded fixture probe is not a general semantic absence detector.
    if (documents.some(document => /\b(retention|retain\w*|delet\w*|purg\w*)\b/i.test(document.text))) {
      throw new Error('Possible retention evidence added; manually review the test oracle.');
    }
    return {
      caseId, status: 'missing-evidence', gap: 'content',
      answer: 'The available sources do not establish the retention period.',
      citations: [],
    };
  }

  const values = standard.map(document => citation(document, 'Approval window'));
  const relationships = standard.map(document => citation(document, 'Document relationships'));
  if (new Set(values.map(value => value.quote)).size !== 2 ||
      relationships.some(reference =>
        !reference.quote.includes('Neither document supersedes the other.') ||
        !reference.quote.includes('no precedence rule'))) {
    throw new Error('Conflict or precedence evidence changed; review the test oracle.');
  }
  return {
    caseId, status: 'conflicting-evidence', gap: 'content-conflict',
    answer: `${values.map(value => `${value.documentId}: ${value.quote}`).join(' ')} ` +
      'The sources provide no precedence rule, so one authoritative window is unresolved. ' +
      'Ask the content owner to clarify.',
    citations: [...values, ...relationships],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const documents = loadLibrary();
  const prompts = JSON.parse(readFileSync(new URL('evals/prompts.json', root), 'utf8'));
  const results = prompts.items.map(item => ({
    question: item.prompt,
    ...simulate(item.name.split(' ')[0], documents),
  }));
  for (const result of results) {
    if (!result.citations.every(reference => verifyCitation(reference, documents))) {
      throw new Error(`${result.caseId}: invalid local citation`);
    }
  }
  const report = {
    mode: 'deterministic-local-simulation',
    limitation: 'No LLM, agent instructions, SharePoint service, indexing, permissions, or Copilot runtime was exercised.',
    timestamp: new Date().toISOString(),
    environment: 'local-simulation',
    scope: documents.map(({ id, path, sha256 }) => ({ id, path, sha256 })),
    results,
  };
  const output = new URL('evals/runs/simulation.json', root);
  mkdirSync(new URL('evals/runs/', root), { recursive: true });
  writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
  console.log(`Saved local capture: ${fileURLToPath(output)}`);
}
