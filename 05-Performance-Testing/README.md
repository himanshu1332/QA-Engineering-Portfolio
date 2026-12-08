# 05 — Performance Testing (Learning Roadmap)

> **Transparency Note:** Performance testing is **not** part of my prior Accenture work experience. This directory documents my structured upskilling roadmap to expand from UI/API/Database SDET work into non-functional performance engineering using **k6 (TypeScript/JavaScript)** and **Apache JMeter**.

## 6-Week Upskilling Plan

| Week | Focus Area | Learning Objective & Planned Practice |
| :---: | :--- | :--- |
| **1–2** | Fundamentals & Workload Modeling | Understand Virtual Users (VUs), RPS/throughput, think time, p95/p99 latency, and error budgets |
| **3–4** | **k6 (TypeScript/JS)** | Leverage my existing TypeScript skills to script API load/stress checks against the local `qa-portfolio-mock-app` (`POST /api/orders`) |
| **5** | **Apache JMeter** | Thread groups, CSV Data Set Config, response assertions, and HTML dashboard generation |
| **6** | CI/CD Threshold Gates | Add non-blocking k6 threshold checks (`http_req_duration p(95) < 300ms`, `http_req_failed < 1%`) into GitHub Actions |

See [`Test-Scenarios/Performance-Learning-Scenarios.md`](./Test-Scenarios/Performance-Learning-Scenarios.md) for planned test design templates.
