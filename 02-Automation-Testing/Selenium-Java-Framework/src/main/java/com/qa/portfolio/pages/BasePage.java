package com.qa.portfolio.pages;

import com.qa.portfolio.utils.WaitUtils;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.PageFactory;

public abstract class BasePage {
    protected final WebDriver driver;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    protected void click(WebElement element) {
        WaitUtils.waitForClickable(driver, element).click();
    }

    protected void type(WebElement element, String text) {
        WebElement visible = WaitUtils.waitForVisible(driver, element);
        visible.clear();
        visible.sendKeys(text);
    }

    protected String getText(WebElement element) {
        return WaitUtils.waitForVisible(driver, element).getText().trim();
    }
}
