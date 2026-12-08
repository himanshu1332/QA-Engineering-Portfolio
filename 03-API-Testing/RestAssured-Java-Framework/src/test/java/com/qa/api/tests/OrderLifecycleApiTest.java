package com.qa.api.tests;

import com.qa.api.client.OrderApiClient;
import com.qa.api.config.ApiConfig;
import com.qa.api.models.OrderRequest;
import com.qa.api.specs.SpecFactory;
import io.restassured.module.jsv.JsonSchemaValidator;
import io.restassured.response.Response;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import java.util.List;
import java.util.Map;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.notNullValue;

public class OrderLifecycleApiTest {
    private OrderApiClient client;
    private String authToken;

    @BeforeClass
    public void authenticate() {
        client = new OrderApiClient();
        authToken = client.loginAndGetToken(ApiConfig.demoEmail(), ApiConfig.demoPassword());
    }

    @Test(priority = 1)
    public void verifyEndToEndOrderAndCrmApiChaining() {
        OrderRequest payload = new OrderRequest(
                "api.chain@example.com",
                List.of(new OrderRequest.OrderItem("SKU-HP-01", "Wireless Headphones", 2000, 2)),
                200,
                "UPI"
        );

        // 1. POST Create Order + JSON Schema Validation + SLA check
        Response createRes = client.createOrder(authToken, payload)
                .then()
                .spec(SpecFactory.slaResponseSpec())
                .statusCode(201)
                .body("subtotal", equalTo(4000))
                .body("tax", equalTo(684))
                .body("totalAmount", equalTo(4484))
                .body(JsonSchemaValidator.matchesJsonSchemaInClasspath("schemas/order-response-schema.json"))
                .extract().response();

        String orderId = createRes.path("id");

        // 2. GET Created Order
        client.getOrder(authToken, orderId)
                .then()
                .statusCode(200)
                .body("id", equalTo(orderId))
                .body("status", equalTo("CREATED"));

        // 3. PUT Full Update
        client.updateOrderFull(authToken, orderId, Map.of("status", "CREATED", "paymentMethod", "CARD"))
                .then()
                .statusCode(200)
                .body("paymentMethod", equalTo("CARD"));

        // 4. PATCH Status -> CONFIRMED and verify Siebel-style CRM ticket sync
        client.patchOrderStatus(authToken, orderId, "CONFIRMED")
                .then()
                .statusCode(200)
                .body("status", equalTo("CONFIRMED"));

        client.getCrmFulfilment(authToken, orderId)
                .then()
                .statusCode(200)
                .body("orderId", equalTo(orderId))
                .body("fulfilmentStage", equalTo("PROCESSING"))
                .body("ticketId", notNullValue());

        // 5. DELETE Cleanup
        client.deleteOrder(authToken, orderId)
                .then()
                .statusCode(200)
                .body("deleted", equalTo(true));
    }

    @Test(priority = 2)
    public void verifyNegativeAuthAndValidationCases() {
        // Missing Bearer Token -> 401
        given()
                .spec(SpecFactory.publicSpec())
                .when()
                .get("/api/orders")
                .then()
                .statusCode(401)
                .body("error", equalTo("UNAUTHORIZED"));

        // Empty items -> 400
        OrderRequest invalidOrder = new OrderRequest("bad@example.com", List.of(), 0, "CARD");
        client.createOrder(authToken, invalidOrder)
                .then()
                .statusCode(400)
                .body("error", equalTo("VALIDATION_ERROR"));

        // Non-existent order -> 404
        client.getOrder(authToken, "ORD-DOES-NOT-EXIST")
                .then()
                .statusCode(404);
    }

    @DataProvider(name = "paymentMethods")
    public Object[][] paymentMethods() {
        return new Object[][]{
                {"CARD", 2000, 360, 2360},
                {"UPI", 3500, 630, 4130},
                {"WALLET", 1000, 180, 1180}
        };
    }

    @Test(dataProvider = "paymentMethods", priority = 3)
    public void verifyDataDrivenOrderTotals(String method, int price, int expectedTax, int expectedTotal) {
        OrderRequest req = new OrderRequest(
                "ddt@example.com",
                List.of(new OrderRequest.OrderItem("SKU-DDT", "DDT Item", price, 1)),
                0,
                method
        );
        String createdId = client.createOrder(authToken, req)
                .then()
                .statusCode(201)
                .body("tax", equalTo(expectedTax))
                .body("totalAmount", equalTo(expectedTotal))
                .extract().path("id");

        client.deleteOrder(authToken, createdId).then().statusCode(200);
    }
}
