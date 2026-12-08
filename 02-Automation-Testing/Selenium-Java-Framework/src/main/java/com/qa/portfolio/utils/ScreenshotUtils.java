package com.qa.portfolio.utils;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public final class ScreenshotUtils {
    private static final DateTimeFormatter TS = DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss");

    private ScreenshotUtils() {}

    public static String capture(WebDriver driver, String testName) {
        try {
            Path dir = Path.of("screenshots");
            Files.createDirectories(dir);
            String filename = testName.replaceAll("[^a-zA-Z0-9_-]", "_") + "_" + LocalDateTime.now().format(TS) + ".png";
            Path target = dir.resolve(filename);
            byte[] bytes = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
            Files.write(target, bytes);
            return target.toAbsolutePath().toString();
        } catch (IOException e) {
            return "";
        }
    }
}
