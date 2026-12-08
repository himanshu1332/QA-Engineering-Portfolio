package com.qa.portfolio.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.ui.Select;

public class CheckoutPage extends BasePage {

    @FindBy(css = "[data-testid='payment-method']")
    private WebElement paymentMethodSelect;

    @FindBy(css = "[data-testid='payment-ref']")
    private WebElement paymentRefInput;

    @FindBy(css = "[data-testid='place-order-btn']")
    private WebElement placeOrderBtn;

    @FindBy(css = "[data-testid='order-confirmation']")
    private WebElement confirmationBanner;

    @FindBy(css = "[data-testid='checkout-error']")
    private WebElement errorBanner;

    public CheckoutPage(WebDriver driver) {
        super(driver);
    }

    public CheckoutPage placeOrder(String method, String reference) {
        new Select(paymentMethodSelect).selectByValue(method);
        if (!"COD".equalsIgnoreCase(method) && reference != null) {
            type(paymentRefInput, reference);
        }
        click(placeOrderBtn);
        return this;
    }

    public String getConfirmationText() {
        return getText(confirmationBanner);
    }

    public String getErrorText() {
        return getText(errorBanner);
    }
}
