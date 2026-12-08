package com.qa.portfolio.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class ShopPage extends BasePage {

    @FindBy(css = "[data-testid='login-email']")
    private WebElement emailInput;

    @FindBy(css = "[data-testid='login-password']")
    private WebElement passwordInput;

    @FindBy(css = "[data-testid='login-submit']")
    private WebElement signInButton;

    @FindBy(css = "[data-testid='login-status']")
    private WebElement loginStatus;

    @FindBy(css = "[data-testid='add-headphones']")
    private WebElement addHeadphonesBtn;

    @FindBy(css = "[data-testid='coupon-input']")
    private WebElement couponInput;

    @FindBy(css = "[data-testid='apply-coupon-btn']")
    private WebElement applyCouponBtn;

    @FindBy(css = "[data-testid='total']")
    private WebElement totalAmount;

    public ShopPage(WebDriver driver) {
        super(driver);
    }

    public ShopPage signIn(String email, String password) {
        type(emailInput, email);
        type(passwordInput, password);
        click(signInButton);
        return this;
    }

    public String getLoginStatus() {
        return getText(loginStatus);
    }

    public ShopPage addHeadphones() {
        click(addHeadphonesBtn);
        return this;
    }

    public ShopPage applyCoupon(String code) {
        if (code != null && !code.isBlank()) {
            type(couponInput, code);
            click(applyCouponBtn);
        }
        return this;
    }

    public String getTotalAmount() {
        return getText(totalAmount);
    }
}
