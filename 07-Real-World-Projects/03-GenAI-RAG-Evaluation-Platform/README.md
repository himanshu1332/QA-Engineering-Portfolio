# Project 3: Enterprise GenAI & RAG Quality Evaluation Platform (Simulated)

> **Portfolio Disclaimer:** Simulated portfolio case study modeled on my **Generative AI Enterprise Platform** experience (LLM output evaluation, RAG grounding, hallucination prevention, and Cypress + Cucumber regression automation).

## Application Overview
An enterprise policy Q&A assistant backed by Retrieval-Augmented Generation (RAG) and policy guardrails (`/genai` in the simulated app). Quality engineering validates **retrieval relevance**, **source grounding**, **anti-hallucination abstention**, **prompt-injection defense**, and **regression stability across model releases**.

## Tech Stack Used
- **UI + BDD Automation:** Cypress + Cucumber (`02-Automation-Testing/Cypress-GenAI-Suite`)
- **Automated Evaluation Harness:** Node.js RAG Rubric Evaluator (`eval-runner.mjs`) checking grounding, citation recall, forbidden hallucination phrases, and guardrail enforcement
- **Manual QA:** Positive, negative, boundary, and adversarial prompt-response test matrix

## Linked Artifacts
| Artifact | Location |
| :--- | :--- |
| BRD, RAG Evaluation Rubric & Defect Reports | [`GenAI-Test-Documentation.md`](./GenAI-Test-Documentation.md) |
| Golden Prompt-Response Dataset | [`rag-golden-dataset.json`](./rag-golden-dataset.json) |
| Automated RAG Evaluation Runner | [`eval-runner.mjs`](./eval-runner.mjs) |
| Cypress + Cucumber Feature Suite | [`../../02-Automation-Testing/Cypress-GenAI-Suite`](../../02-Automation-Testing/Cypress-GenAI-Suite) |

## Run Locally
```bash
node 07-Real-World-Projects/03-GenAI-RAG-Evaluation-Platform/eval-runner.mjs
```
