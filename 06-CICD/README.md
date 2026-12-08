# CI/CD Integration & Dockerized Test Environment

This module demonstrates continuous testing pipelines across the three CI/CD platforms listed in my engineering stack: **GitHub Actions**, **Jenkins**, and **Azure DevOps**, plus a **Dockerized local test target** (`qa-portfolio-mock-app` + `postgres-qa`).

## Folder Structure

| Path | Purpose |
| :--- | :--- |
| [`.github/workflows/qa-portfolio-ci.yml`](../../.github/workflows/qa-portfolio-ci.yml) | Active GitHub Actions workflow (PR gates, nightly schedule, artifact upload) |
| [`GitHub-Actions/README.md`](./GitHub-Actions/README.md) | Workflow triggers, matrix strategy, and failure alert design |
| [`Jenkins/Jenkinsfile`](./Jenkins/Jenkinsfile) | Declarative Jenkins pipeline with parallel UI/API stages & Allure/JUnit publishing |
| [`Azure-DevOps/azure-pipelines.yml`](./Azure-DevOps/azure-pipelines.yml) | Multi-stage Azure Pipelines YAML for Maven + Playwright |
| [`Docker/docker-compose.yml`](./Docker/docker-compose.yml) | Local simulated E-Commerce/CRM/GenAI/Banking server + PostgreSQL DB |

## Running the Simulated Target Locally

### Option 1: Direct Node.js (No Docker required)
```bash
node 06-CICD/Docker/mock-app/server.js
# In a second terminal:
node 06-CICD/Docker/mock-app/smoke-check.mjs
```

### Option 2: Docker Compose (Mock App + PostgreSQL)
```bash
cd 06-CICD/Docker
docker compose up -d --build
```
