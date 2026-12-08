package com.qa.portfolio.tests;

import com.qa.portfolio.base.BaseTest;
import com.qa.portfolio.listeners.RetryAnalyzer;
import com.qa.portfolio.pages.CheckoutPage;
import com.qa.portfolio.pages.ShopPage;
import com.qa.portfolio.utils.TestDataReader;
import org.testng.Assert;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import java.util.List;
import java.util.Map;

public class CheckoutDataDrivenTest extends BaseTest {

    @DataProvider(name = "checkoutData", parallel = true)
    public Object[][] checkoutDataProvider() {
        List<Map<String, String>> rows = TestDataReader.readJsonList("testdata/checkout_data.json");
        Object[][] data = new Object[rows.size()][1];
        for (int i = 0; i < rows.size(); i++) {
            data[i][0] = rows.get(i);
        }
        return data;
    }

    @Test(dataProvider = "checkoutData", retryAnalyzer = RetryAnalyzer.class)
    public void verifyMultiPaymentCheckout(Map<String, String> testCase) {
        ShopPage shop = new ShopPage(driver());
        shop.addHeadphones().applyCoupon(testCase.get("coupon"));

        Assert.assertEquals(shop.getTotalAmount(), testCase.get("expectedTotal"),
                "Total mismatch for coupon=" + testCase.get("coupon"));

        CheckoutPage checkout = new CheckoutPage(driver());
        checkout.placeOrder(testCase.get("method"), testCase.get("ref"));

        Assert.assertTrue(checkout.getConfirmationText().contains("via " + testCase.get("method")),
                "Confirmation banner missing payment method");
    }
}
