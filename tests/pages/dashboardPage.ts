import { Page, Locator, expect } from "@playwright/test";

export default class DashboardPage {
  readonly page: Page;
  readonly recentTransactionsHeader: Locator;
  readonly recentTransactionsPanel: Locator;
  readonly columnId: Locator;
  readonly columnCreatedAt: Locator;
  readonly columnType: Locator;
  readonly columnGold: Locator;
  readonly columnEuro: Locator;
  readonly columnStatus: Locator;
  readonly csvExportHeader: Locator;
  readonly csvExportTable: Locator;
  readonly profileBalancesReportLabel: Locator;
  readonly balanceDatePicker: Locator;
  readonly transactionsConfirmedLabel: Locator;
  readonly transactionsConfirmedDateFrom: Locator;
  readonly transactionsConfirmedDateTo: Locator;
  readonly purchasesConfirmedLabel: Locator;
  readonly purchasesConfirmedDateFrom: Locator;
  readonly purchasesConfirmedDateTo: Locator;
  readonly downloadButtons: Locator;
  readonly kpisHeader: Locator;
  readonly kpisPanel: Locator;
  readonly kpiAuaTable: Locator;
  readonly kpiEcosystemTable: Locator;
  readonly kpiVoimaTable: Locator;
  readonly kpiCustomersTable: Locator;
  readonly newCustomersHeader: Locator;
  readonly newCustomersPanel: Locator;
  readonly newCustomersTable: Locator;
  readonly newCustomersColumnCreatedAt: Locator;
  readonly newCustomersColumnType: Locator;

  constructor(page: Page) {
    this.page = page;
    this.recentTransactionsHeader = page.locator(
      '.panel h3:text("Recent transactions")'
    );
    this.recentTransactionsPanel = page.locator(
      '.panel:has(h3:text("Recent transactions"))'
    );
    this.columnId = this.recentTransactionsPanel.locator("th.col.col-id");
    this.columnCreatedAt = this.recentTransactionsPanel.locator(
      "th.col.col-created_at"
    );
    this.columnType = this.recentTransactionsPanel.locator("th.col.col-type");
    this.columnGold = this.recentTransactionsPanel.locator("th.col.col-gold");
    this.columnEuro = this.recentTransactionsPanel.locator("th.col.col-euro");
    this.columnStatus =
      this.recentTransactionsPanel.locator("th.col.col-status");
    this.csvExportHeader = page.locator('.panel h3:text("CSV export")');
    this.csvExportTable = page.locator('.panel:has(h3:text("CSV export"))');
    this.profileBalancesReportLabel = page.locator(
      'label[for="q_balance_timestamp_lteq_or_null"]'
    );
    this.balanceDatePicker = page.locator(
      'input[id="q_balance_timestamp_lteq_or_null"]'
    );
    this.transactionsConfirmedLabel = page.locator(
      'label[for="q_transaction_contract_confirmed_at_gteq"]'
    );
    this.transactionsConfirmedDateFrom = page.locator(
      'input[id="q_transaction_contract_confirmed_at_gteq"]'
    );
    this.transactionsConfirmedDateTo = page.locator(
      'input[id="q_transaction_contract_confirmed_at_lteq"]'
    );
    this.purchasesConfirmedLabel = page.locator('label[for="filters_from"]');
    this.purchasesConfirmedDateFrom = page.locator('input[id="filters_from"]');
    this.purchasesConfirmedDateTo = page.locator('input[id="filters_to"]');
    this.downloadButtons = page.locator(
      'input[type="submit"][value="Download"]'
    );
    this.kpisHeader = page.locator('.panel h3:text("KPIs")');
    this.kpisPanel = page.locator("#dashboard-kpi");
    this.kpiAuaTable = this.kpisPanel.locator("table").nth(0);
    this.kpiEcosystemTable = this.kpisPanel.locator("table").nth(1);
    this.kpiVoimaTable = this.kpisPanel.locator("table").nth(2);
    this.kpiCustomersTable = this.kpisPanel.locator("table").nth(3);
    this.newCustomersHeader = page.locator('.panel h3:text("New customers")');
    this.newCustomersPanel = page.locator(
      '.panel:has(h3:text("New customers"))'
    );
    this.newCustomersTable = this.newCustomersPanel.locator("table");
    this.newCustomersColumnCreatedAt = this.newCustomersTable.locator(
      "th.col.col-created_at"
    );
    this.newCustomersColumnType =
      this.newCustomersTable.locator("th.col.col-type");
  }

  async expectRecentTransactionsHeaderVisible() {
    await expect(this.recentTransactionsHeader).toBeVisible();
  }

  async expectRecentTransactionTableColumnsVisible() {
    await expect(this.columnId).toBeVisible();
    await expect(this.columnCreatedAt).toBeVisible();
    await expect(this.columnType).toBeVisible();
    await expect(this.columnGold).toBeVisible();
    await expect(this.columnEuro).toBeVisible();
    await expect(this.columnStatus).toBeVisible();
  }

  async expectCsvExportHeaderVisible() {
    await expect(this.csvExportHeader).toBeVisible();
  }

  async expectProfileBalanceReportVisible() {
    await expect(this.csvExportTable).toBeVisible();
    await expect(this.profileBalancesReportLabel).toBeVisible();
    await expect(this.balanceDatePicker).toBeVisible();
  }

  async expectTransactionsConfirmedBetweenReportVisible() {
    await expect(this.transactionsConfirmedLabel).toBeVisible();
    await expect(this.transactionsConfirmedDateFrom).toBeVisible();
    await expect(this.transactionsConfirmedDateTo).toBeVisible();
  }

  async expectDownloadButtonsVisible(expected: number) {
    await expect(this.downloadButtons).toHaveCount(expected);
    for (let i = 0; i < expected; i++) {
      await expect(this.downloadButtons.nth(i)).toBeVisible();
    }
  }

  async expectPurchasesConfirmedBetweenReportVisible() {
    await expect(this.purchasesConfirmedLabel).toBeVisible();
    await expect(this.purchasesConfirmedDateFrom).toBeVisible();
    await expect(this.purchasesConfirmedDateTo).toBeVisible();
  }

  async expectKpisHeaderVisible() {
    await expect(this.kpisHeader).toBeVisible();
  }

  async expectKpisPanelVisible() {
    await expect(this.kpisPanel).toBeVisible();
  }

  async expectKpiTablesVisible() {
    await expect(this.kpiAuaTable).toBeVisible();
    await expect(this.kpiEcosystemTable).toBeVisible();
    await expect(this.kpiVoimaTable).toBeVisible();
    await expect(this.kpiCustomersTable).toBeVisible();
  }

  async expectNewCustomersSectionVisible() {
    await expect(this.newCustomersHeader).toBeVisible();
    await expect(this.newCustomersTable).toBeVisible();
    await expect(this.newCustomersColumnCreatedAt).toBeVisible();
    await expect(this.newCustomersColumnType).toBeVisible();
  }

  async downloadAndVerifyReport(buttonIndex: number, expectedFilename: string) {
    // Prepare to listen for download
    const downloadPromise = this.page.waitForEvent("download");

    // Click the download button
    await this.downloadButtons.nth(buttonIndex).click();

    // Wait for the file to be downloaded
    const download = await downloadPromise;

    // Verify that the file was downloaded
    const suggestedFilename = download.suggestedFilename();
    console.log("Downloaded file:", suggestedFilename);
    console.log("Expected filename:", expectedFilename);

    // Check the filename
    expect(suggestedFilename).toBe(expectedFilename);
  }

  calculateDateOneMonthAgo(): {
    formattedDate: string;
    dateStr: string;
    timeStr: string;
  } {
    const today = new Date();
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const formattedDate = oneMonthAgo.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM
    const dateStr = oneMonthAgo.toISOString().slice(0, 10); // YYYY-MM-DD
    const timeStr = oneMonthAgo.toISOString().slice(11, 16).replace(/:/g, "_"); // HH_MM

    return { formattedDate, dateStr, timeStr };
  }

  calculateDateRange(): {
    formattedDateFrom: string;
    formattedDateTo: string;
    dateFromStr: string;
    dateToStr: string;
  } {
    const today = new Date();
    const dateFrom = new Date(today);
    dateFrom.setMonth(dateFrom.getMonth() - 1); // One month ago
    const formattedDateFrom = dateFrom.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM

    const dateTo = new Date(today);
    dateTo.setDate(dateTo.getDate() - 1); // Yesterday
    const formattedDateTo = dateTo.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM

    const dateFromStr = dateFrom.toISOString().slice(0, 10); // YYYY-MM-DD
    const dateToStr = dateTo.toISOString().slice(0, 10); // YYYY-MM-DD

    return { formattedDateFrom, formattedDateTo, dateFromStr, dateToStr };
  }
}
