package com.qa.portfolio.bdd;

import com.qa.portfolio.driver.DriverFactory;
import com.qa.portfolio.pages.CheckoutPage;
import com.qa.portfolio.pages.ShopPage;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.testng.Assert;

public class CheckoutSteps {
    private ShopPage shopPage;
    private CheckoutPage checkoutPage;

    @Given("the customer is on the ShopSphere storefront")
    public void customerOnStorefront() {
        shopPage = new ShopPage(DriverFactory.getDriver());
        checkoutPage = new CheckoutPage(DriverFactory.getDriver());
    }

    @When("the customer adds Wireless Headphones to the cart")
    public void addHeadphones() {
        shopPage.addHeadphones();
    }

    @And("applies coupon {string}")
    public void applyCoupon(String coupon) {
        shopPage.applyCoupon(coupon);
    }

    @And("submits checkout with payment method {string} and reference {string}")
    public void submitCheckout(String method, String reference) {
        checkoutPage.placeOrder(method, reference);
    }

    @Then("the order confirmation banner should contain {string}")
    public void verifyOrderConfirmation(String expectedFragment) {
        Assert.assertTrue(checkoutPage.getConfirmationText().contains(expectedFragment));
    }
}
