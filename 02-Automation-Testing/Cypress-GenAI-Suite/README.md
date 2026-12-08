# Cypress + Cucumber BDD — Enterprise GenAI & RAG Validation Suite

Aligned with my Generative AI Enterprise Platform testing experience, this suite automates prompt-response regression checks across **grounded RAG retrieval**, **safe abstention (anti-hallucination)**, **prompt-injection guardrails**, and **empty-input boundary validation**.

## Local Execution
1. Start the local simulated server: `node ../../06-CICD/Docker/mock-app/server.js`
2. Run Cypress headless:
```bash
npm install
npm run cy:run
```
