package com.qa.api.config;

public final class ApiConfig {
    private ApiConfig() {}

    public static String baseUrl() {
        return System.getProperty("api.base.url",
                System.getenv().getOrDefault("BASE_URL", "http://127.0.0.1:4100"));
    }

    public static String demoEmail() {
        return System.getenv().getOrDefault("DEMO_EMAIL", "demo.buyer@example.com");
    }

    public static String demoPassword() {
        return System.getenv().getOrDefault("DEMO_PASSWORD", "DemoPass@123");
    }
}
