# Rest Assured (Java) API Automation Framework

Automated REST API suite validating **Order Management & CRM Fulfilment** contracts using **Rest Assured**, **TestNG**, **Jackson**, **JSON Schema Validator**, and **Allure**.

## Run Locally
1. Start the local simulated API: `node ../../06-CICD/Docker/mock-app/server.js`
2. Run Maven tests (uses included Maven Wrapper if `mvn` is not on PATH):
```bash
.\mvnw.cmd test   # or: ./mvnw test / mvn test
```
