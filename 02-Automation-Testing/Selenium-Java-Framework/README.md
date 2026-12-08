# Selenium WebDriver (Java) Hybrid & Cucumber BDD Framework

Production-style Java 17 + Maven automation framework combining **Page Object Model (POM) + PageFactory**, **Cucumber BDD**, **TestNG Parallel Execution (`ThreadLocal<WebDriver>`)**, **Data-Driven JSON `@DataProvider`**, **Keyword-Driven CSV Engine**, **RetryAnalyzer**, **Log4j2**, **Extent Reports**, and **Allure Reports**.

## Prerequisites
- Java 17+ (`java -version`)
- Apache Maven 3.8+ (`mvn -version`) or use the included Maven Wrapper (`.\mvnw.cmd` / `./mvnw`)
- Local Simulated App running (`node ../../06-CICD/Docker/mock-app/server.js`)

## Execution Commands
```bash
# Run full TestNG + Cucumber suite (headless Chrome by default)
.\mvnw.cmd test   # or: ./mvnw test / mvn test

# Override browser & URL via CLI
.\mvnw.cmd test -Dbrowser=edge -Dheadless=true -Dbase.url=http://127.0.0.1:4100
```
