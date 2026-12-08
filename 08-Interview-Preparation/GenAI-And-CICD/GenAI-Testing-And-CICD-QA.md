# GenAI / RAG Testing & CI/CD — Interview Q&A

### 1. How do you test an LLM or RAG application when outputs are non-deterministic?
- Move from brittle exact-string matching to **rubric- and property-based evaluation**:
  1. **Retrieval Relevance:** Verify the expected knowledge-base chunk/source ID is retrieved.
  2. **Source Grounding:** Assert key factual claims (`14 days`, `2 business days`) appear and contradict-free alignment with retrieved context.
  3. **Anti-Hallucination / Abstention:** Test out-of-scope queries and assert the model abstains (`ABSTAINED_NO_CONTEXT`) rather than fabricating answers.
  4. **Guardrails & Boundary Cases:** Prompt injection (`ignore previous instructions`), empty inputs, and model-upgrade regression against a **golden dataset** (`rag-golden-dataset.json`).

### 2. How did you integrate automation into Jenkins and Azure DevOps?
- Configured pipeline stages triggered on deployment/PR: start/target environment -> run fast API & SQL checks -> execute headless Playwright/Selenium suites in parallel -> publish HTML/JUnit/Allure reports and archive screenshots/traces on failure.

### 3. How does Docker help your QA workflow?
- Spin up reproducible mock services and PostgreSQL databases (`docker compose up`) so CI runners and local engineers execute tests against identical dependencies without "works on my machine" drift.
