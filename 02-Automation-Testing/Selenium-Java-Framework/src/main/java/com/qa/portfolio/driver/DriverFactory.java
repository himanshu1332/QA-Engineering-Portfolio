package com.qa.portfolio.driver;

import com.qa.portfolio.config.ConfigReader;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.edge.EdgeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

/**
 * Thread-safe WebDriver factory supporting parallel cross-browser execution via Selenium Manager.
 */
public final class DriverFactory {
    private static final Logger LOG = LogManager.getLogger(DriverFactory.class);
    private static final ThreadLocal<WebDriver> DRIVER_THREAD = new ThreadLocal<>();

    private DriverFactory() {}

    public static void initDriver(String browserOverride) {
        String browser = (browserOverride != null && !browserOverride.isBlank())
                ? browserOverride.toLowerCase()
                : ConfigReader.get("browser").toLowerCase();
        boolean headless = ConfigReader.getBoolean("headless");

        WebDriver driver = switch (browser) {
            case "firefox" -> {
                FirefoxOptions opts = new FirefoxOptions();
                if (headless) opts.addArguments("-headless");
                yield new FirefoxDriver(opts);
            }
            case "edge" -> {
                EdgeOptions opts = new EdgeOptions();
                if (headless) opts.addArguments("--headless=new");
                yield new EdgeDriver(opts);
            }
            default -> {
                ChromeOptions opts = new ChromeOptions();
                if (headless) opts.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
                yield new ChromeDriver(opts);
            }
        };

        driver.manage().window().maximize();
        DRIVER_THREAD.set(driver);
        LOG.info("Initialized {} driver (headless={}) on thread {}", browser, headless, Thread.currentThread().getId());
    }

    public static WebDriver getDriver() {
        WebDriver driver = DRIVER_THREAD.get();
        if (driver == null) {
            throw new IllegalStateException("WebDriver not initialized for current thread");
        }
        return driver;
    }

    public static void quitDriver() {
        WebDriver driver = DRIVER_THREAD.get();
        if (driver != null) {
            driver.quit();
            DRIVER_THREAD.remove();
            LOG.info("Quit WebDriver on thread {}", Thread.currentThread().getId());
        }
    }
}
