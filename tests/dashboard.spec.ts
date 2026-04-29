import { test, expect } from "@playwright/test";
import { login } from "./helpers/auth";
import DashboardPage from "./pages/dashboardPage";

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("Recent transaction section should be visible on dashboard", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.expectRecentTransactionsHeaderVisible();
    await dashboardPage.expectRecentTransactionTableColumnsVisible();
  });

  test("CSV export section should be visible on dashboard", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.expectCsvExportHeaderVisible();
    await dashboardPage.expectProfileBalanceReportVisible();
    await dashboardPage.expectTransactionsConfirmedBetweenReportVisible();
    await dashboardPage.expectPurchasesConfirmedBetweenReportVisible();
    await dashboardPage.expectDownloadButtonsVisible(3);
  });

  test("KPIs section should be visible on dashboard", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.expectKpisHeaderVisible();
    await dashboardPage.expectKpisPanelVisible();
    await dashboardPage.expectKpiTablesVisible();
  });

  test("New costumers section should be visible on dashboard", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.expectNewCustomersSectionVisible();
  });

  test("Should be able to download profile balance report", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);

    // Calculate the exact date one month ago
    const { formattedDate, dateStr, timeStr } =
      dashboardPage.calculateDateOneMonthAgo();

    // Fill date picker
    await dashboardPage.balanceDatePicker.fill(formattedDate);

    // Download and verify report
    await dashboardPage.downloadAndVerifyReport(
      0,
      `profile_balances_at_${dateStr}T${timeStr}.csv`
    );
  });

  test("Should be able to check Transactions confirmed between (Helsinki Time)", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);

    // Calculate exact date range - one month before today
    const { formattedDateFrom, formattedDateTo, dateFromStr, dateToStr } =
      dashboardPage.calculateDateRange();

    // Fill date range
    await dashboardPage.transactionsConfirmedDateFrom.fill(formattedDateFrom);
    await dashboardPage.transactionsConfirmedDateTo.fill(formattedDateTo);

    // Download and verify report
    await dashboardPage.downloadAndVerifyReport(
      1,
      `transactions_${dateFromStr}_to_${dateToStr}.csv`
    );
  });

  test("Should be able to download Purchases/direct purchases with deposit steps confirmed between (Helsinki Time)", async ({
    page,
  }) => {
    const dashboardPage = new DashboardPage(page);

    // Calculate exact date range - one month before today
    const { formattedDateFrom, formattedDateTo, dateFromStr, dateToStr } =
      dashboardPage.calculateDateRange();

    // Fill date range
    await dashboardPage.purchasesConfirmedDateFrom.fill(formattedDateFrom);
    await dashboardPage.purchasesConfirmedDateTo.fill(formattedDateTo);

    // Download and verify report
    await dashboardPage.downloadAndVerifyReport(
      2,
      `purchase_deposits_${dateFromStr}_to_${dateToStr}.csv`
    );
  });
});


