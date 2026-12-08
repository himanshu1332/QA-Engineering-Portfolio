package com.qa.portfolio.utils;

import com.qa.portfolio.config.ConfigReader;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.List;
import java.util.Map;

/**
 * Keyword-driven step executor using a uniform dispatch map instead of repetitive branching.
 */
public class KeywordEngine {
    private static final Logger LOG = LogManager.getLogger(KeywordEngine.class);
    private final WebDriver driver;

    @FunctionalInterface
    private interface StepAction {
        void run(String locator, String value);
    }

    private final Map<String, StepAction> actions;

    public KeywordEngine(WebDriver driver) {
        this.driver = driver;
        this.actions = Map.of(
                "OPEN", (loc, val) -> driver.get(ConfigReader.get("base.url") + val),
                "TYPE", (loc, val) -> {
                    WebElement el = WaitUtils.waitForVisible(driver, By.cssSelector(loc));
                    el.clear();
                    el.sendKeys(val);
                },
                "CLICK", (loc, val) -> WaitUtils.waitForClickable(driver, driver.findElement(By.cssSelector(loc))).click(),
                "ASSERT_TEXT", (loc, val) -> {
                    String actual = WaitUtils.waitForVisible(driver, By.cssSelector(loc)).getText().trim();
                    if (!actual.contains(val)) {
                        throw new AssertionError("Expected text containing '" + val + "' but got '" + actual + "'");
                    }
                }
        );
    }

    public void executeCsvSuite(String csvResource) {
        List<String[]> steps = TestDataReader.readCsv(csvResource);
        for (String[] row : steps) {
            String keyword = row[0].trim().toUpperCase();
            String locator = row[1].trim();
            String value = row[2].trim();
            StepAction action = actions.get(keyword);
            if (action == null) {
                throw new IllegalArgumentException("Unsupported keyword: " + keyword);
            }
            LOG.info("Executing keyword={} locator={} value={}", keyword, locator, value);
            action.run(locator, value);
        }
    }
}
