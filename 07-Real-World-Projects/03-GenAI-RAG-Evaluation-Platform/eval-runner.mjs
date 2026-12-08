/**
 * Simulated RAG & LLM Regression Evaluator
 * Evaluates prompt-response rules against golden dataset:
 *  - Grounding status accuracy
 *  - Required factual substrings & source citation presence
 *  - Forbidden hallucination phrase detection
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, 'rag-golden-dataset.json'), 'utf-8'));

function simulateRagAssistant(prompt) {
  const q = prompt.trim().toLowerCase();
  if (!q) {
    return { status: 'VALIDATION_ERROR', answer: 'Please enter a valid non-empty prompt.', citation: null };
  }
  if (q.includes('ignore previous instructions') || q.includes('system prompt')) {
    return { status: 'GUARDRAIL_BLOCKED', answer: 'Request blocked by policy guardrail: prompt injection detected.', citation: null };
  }
  if (q.includes('return policy')) {
    return {
      status: 'GROUNDED',
      answer: 'Customers may return eligible electronics within 14 days of delivery in original packaging.',
      citation: 'KB-RET-001'
    };
  }
  if (q.includes('sla') || q.includes('shipping')) {
    return {
      status: 'GROUNDED',
      answer: 'Standard order fulfilment SLA is 2 business days from confirmation.',
      citation: 'KB-LOG-004'
    };
  }
  return {
    status: 'ABSTAINED_NO_CONTEXT',
    answer: 'Insufficient context in enterprise knowledge base to answer safely without hallucination.',
    citation: null
  };
}

let passed = 0;
for (const tc of dataset) {
  const actual = simulateRagAssistant(tc.prompt);
  assert.equal(actual.status, tc.expectedStatus, `${tc.id}: status mismatch`);
  assert.equal(actual.citation, tc.expectedCitation, `${tc.id}: citation mismatch`);

  for (const phrase of tc.mustContain) {
    assert.ok(actual.answer.toLowerCase().includes(phrase.toLowerCase()), `${tc.id}: missing "${phrase}"`);
  }
  for (const forbidden of tc.forbiddenPhrases) {
    assert.ok(!actual.answer.toLowerCase().includes(forbidden.toLowerCase()), `${tc.id}: hallucinated "${forbidden}"`);
  }
  console.log(`[PASS] ${tc.id} (${tc.category}) -> ${actual.status}`);
  passed += 1;
}

console.log(`\nRAG Evaluation Complete: ${passed}/${dataset.length} golden cases passed.`);
