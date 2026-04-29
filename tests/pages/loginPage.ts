import { Page, Locator, expect } from "@playwright/test";

export default class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly logIn: Locator;
  readonly pageTitle: Locator;
  readonly logoutButton: Locator;
  readonly errorAlert: Locator;
  readonly successNotification: Locator;
  readonly forgotPasswordLink: Locator;
  readonly resetPasswordSubmit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator("#admin_user_email");
    this.password = page.locator("#admin_user_password");
    this.logIn = page.locator('input[type="submit"][name="commit"]');
    this.pageTitle = page.locator("h2#page_title");
    this.logoutButton = page.locator(
      'a[data-method="get"][href="/admin/logout"]'
    );
    this.errorAlert = page.locator(".flashes .flash.flash_alert");
    this.successNotification = page.locator(".flash.flash_notice");
    this.forgotPasswordLink = page.locator('a[href="/admin/password/new"]');
    this.resetPasswordSubmit = page.locator(
      'input[type="submit"][value="Send me reset password instructions"]'
    );
  }

  async goto() {
    await this.page.goto("https://beta.voimatest.com/admin/login", {
      waitUntil: "networkidle",
    });
    // ensure login form is ready
    await this.email.waitFor({ state: "visible", timeout: 10000 });
  }

  async loginWith(email: string, password: string) {
    // ensure the email field is visible before interacting
    await this.email.waitFor({ state: "visible", timeout: 10000 });
    await this.email.fill(email);
    await this.password.fill(password);
    await this.logIn.click();
    await this.page.waitForLoadState("networkidle");
  }

  async expectDashboardVisible() {
    await expect(this.pageTitle).toBeVisible();
  }
}
