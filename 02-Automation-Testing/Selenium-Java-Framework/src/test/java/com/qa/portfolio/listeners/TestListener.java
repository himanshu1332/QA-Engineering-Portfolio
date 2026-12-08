package com.qa.portfolio.listeners;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.qa.portfolio.driver.DriverFactory;
import com.qa.portfolio.utils.ScreenshotUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

public class TestListener implements ITestListener {
    private static final Logger LOG = LogManager.getLogger(TestListener.class);
    private static ExtentReports extent;
    private static final ThreadLocal<ExtentTest> TEST_NODE = new ThreadLocal<>();

    @Override
    public void onStart(ITestContext context) {
        ExtentSparkReporter spark = new ExtentSparkReporter("extent-reports/ExtentReport.html");
        spark.config().setReportName("QA Portfolio — Selenium Hybrid Report");
        extent = new ExtentReports();
        extent.attachReporter(spark);
    }

    @Override
    public void onTestStart(ITestResult result) {
        TEST_NODE.set(extent.createTest(result.getMethod().getMethodName()));
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        TEST_NODE.get().pass("Test passed");
    }

    @Override
    public void onTestFailure(ITestResult result) {
        LOG.error("Test failed: {}", result.getName(), result.getThrowable());
        String screenshotPath = ScreenshotUtils.capture(DriverFactory.getDriver(), result.getName());
        ExtentTest node = TEST_NODE.get();
        node.fail(result.getThrowable());
        if (!screenshotPath.isBlank()) {
            node.addScreenCaptureFromPath(screenshotPath);
        }
    }

    @Override
    public void onFinish(ITestContext context) {
        if (extent != null) {
            extent.flush();
        }
    }
}
