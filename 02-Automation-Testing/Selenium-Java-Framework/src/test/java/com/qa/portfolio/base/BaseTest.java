package com.qa.portfolio.base;

import com.qa.portfolio.config.ConfigReader;
import com.qa.portfolio.driver.DriverFactory;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Optional;
import org.testng.annotations.Parameters;

public class BaseTest {

    @Parameters({"browser"})
    @BeforeMethod(alwaysRun = true)
    public void setUp(@Optional("") String browser) {
        DriverFactory.initDriver(browser);
        DriverFactory.getDriver().get(ConfigReader.get("base.url"));
    }

    protected WebDriver driver() {
        return DriverFactory.getDriver();
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        DriverFactory.quitDriver();
    }
}
