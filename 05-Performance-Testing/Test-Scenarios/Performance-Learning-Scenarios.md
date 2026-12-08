# Performance Test Design Templates (Study Reference)

| Test Type | Objective | Planned Target Profile (Local Lab) | Key Metrics to Monitor |
| :--- | :--- | :--- | :--- |
| **Load Test** | Validate SLA under expected normal peak traffic | Ramp 0 -> 50 VUs over 1 min, hold 5 mins | `p95 < 300ms`, `0%` HTTP 5xx |
| **Stress Test** | Identify breaking point and graceful degradation | Step +25 VUs every 2 mins up to 200 VUs | Saturation point, error rate inflection |
| **Spike Test** | Verify resilience during sudden flash-sale bursts | Jump 10 -> 150 VUs in 10s, drop back to 10 | Recovery time, queue backlog |
| **Endurance (Soak)** | Detect memory leaks or DB connection pool exhaustion | Steady 30 VUs for 60+ mins | Heap memory trend, latency drift |
