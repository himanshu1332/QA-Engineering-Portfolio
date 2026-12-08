package com.qa.portfolio.tests;

import com.qa.portfolio.base.BaseTest;
import com.qa.portfolio.listeners.RetryAnalyzer;
import com.qa.portfolio.utils.KeywordEngine;
import org.testng.annotations.Test;

public class KeywordDrivenSmokeTest extends BaseTest {

    @Test(retryAnalyzer = RetryAnalyzer.class)
    public void verifySmokeWorkflowViaKeywords() {
        new KeywordEngine(driver()).executeCsvSuite("testdata/keyword_smoke.csv");
    }
}
