package com.qa.portfolio.listeners;

import com.qa.portfolio.config.ConfigReader;
import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

public class RetryAnalyzer implements IRetryAnalyzer {
    private int attempts = 0;

    @Override
    public boolean retry(ITestResult result) {
        int maxRetries = ConfigReader.getInt("retry.count");
        if (attempts < maxRetries) {
            attempts++;
            return true;
        }
        return false;
    }
}
