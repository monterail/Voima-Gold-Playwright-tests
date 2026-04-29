import { Page, Locator, expect } from "@playwright/test";

export default class CustomersPage {
  readonly page: Page;
  readonly customersMenuLink: Locator;
  readonly identitiesLink: Locator;
  readonly identitiesPageTitle: Locator;
  readonly columnId: Locator;
  readonly columnCreatedAt: Locator;
  readonly columnNationalities: Locator;
  readonly columnStatus: Locator;
  readonly columnTags: Locator;

  constructor(page: Page) {
    this.page = page;
    this.customersMenuLink = page.locator('a[href="#"]:has-text("Customers")');
    this.identitiesLink = page.locator(
      'li#identities a[href="/admin/identities"]'
    );
    this.identitiesPageTitle = page.locator(
      'h2#page_title:has-text("Identities")'
    );
    this.columnId = page.locator("th.col.col-id");
    this.columnCreatedAt = page.locator("th.col.col-created_at");
    this.columnNationalities = page.locator("th.col.col-nationalities");
    this.columnStatus = page.locator("th.col.col-status");
    this.columnTags = page.locator("th.col.col-tags");
  }
}
