package com.qa.api.client;

import com.qa.api.models.OrderRequest;
import com.qa.api.specs.SpecFactory;
import io.restassured.response.Response;

import java.util.Map;

import static io.restassured.RestAssured.given;

public class OrderApiClient {

    public String loginAndGetToken(String email, String password) {
        return given()
                .spec(SpecFactory.publicSpec())
                .body(Map.of("email", email, "password", password))
                .when()
                .post("/api/auth/login")
                .then()
                .statusCode(200)
                .extract()
                .path("token");
    }

    public Response createOrder(String token, OrderRequest request) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .body(request)
                .when()
                .post("/api/orders");
    }

    public Response getOrder(String token, String orderId) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .when()
                .get("/api/orders/{id}", orderId);
    }

    public Response updateOrderFull(String token, String orderId, Map<String, Object> body) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .body(body)
                .when()
                .put("/api/orders/{id}", orderId);
    }

    public Response patchOrderStatus(String token, String orderId, String status) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .body(Map.of("status", status))
                .when()
                .patch("/api/orders/{id}", orderId);
    }

    public Response getCrmFulfilment(String token, String orderId) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .when()
                .get("/api/crm/fulfilment/{orderId}", orderId);
    }

    public Response deleteOrder(String token, String orderId) {
        return given()
                .spec(SpecFactory.authenticatedSpec(token))
                .when()
                .delete("/api/orders/{id}", orderId);
    }
}
