package com.qa.portfolio.bdd;

import com.qa.portfolio.config.ConfigReader;
import com.qa.portfolio.driver.DriverFactory;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

public class Hooks {

    @Before
    public void setUpScenario() {
        DriverFactory.initDriver("");
        DriverFactory.getDriver().get(ConfigReader.get("base.url"));
    }

    @After
    public void tearDownScenario(Scenario scenario) {
        if (scenario.isFailed()) {
            byte[] png = ((TakesScreenshot) DriverFactory.getDriver()).getScreenshotAs(OutputType.BYTES);
            scenario.attach(png, "image/png", scenario.getName());
        }
        DriverFactory.quitDriver();
    }
}
