package com.qa.portfolio.utils;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public final class TestDataReader {
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private TestDataReader() {}

    public static List<Map<String, String>> readJsonList(String classpathResource) {
        try (InputStream is = TestDataReader.class.getClassLoader().getResourceAsStream(classpathResource)) {
            if (is == null) {
                throw new IllegalArgumentException("Resource not found: " + classpathResource);
            }
            return MAPPER.readValue(is, new TypeReference<>() {});
        } catch (IOException e) {
            throw new RuntimeException("Unable to read JSON test data: " + classpathResource, e);
        }
    }

    public static List<String[]> readCsv(String classpathResource) {
        try (InputStream is = TestDataReader.class.getClassLoader().getResourceAsStream(classpathResource)) {
            if (is == null) {
                throw new IllegalArgumentException("CSV not found: " + classpathResource);
            }
            List<String[]> rows = new ArrayList<>();
            try (BufferedReader br = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {
                String line;
                boolean isHeader = true;
                while ((line = br.readLine()) != null) {
                    if (isHeader) {
                        isHeader = false;
                        continue;
                    }
                    if (!line.isBlank()) {
                        rows.add(line.split(",", -1));
                    }
                }
            }
            return rows;
        } catch (IOException e) {
            throw new RuntimeException("Unable to read CSV test data: " + classpathResource, e);
        }
    }
}
