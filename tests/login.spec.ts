import { test, expect } from "@playwright/test";
import { login } from "./helpers/auth";
import LoginPage from "./pages/loginPage";
import { adminCredentials } from "./fixtures/admin_credentials";

test.describe("Successful login", () => {
  test("Should be able to log in correctly", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.email.fill(adminCredentials.email);
    await loginPage.password.fill(adminCredentials.password);
    await loginPage.logIn.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.successNotification).toBeVisible();
    await loginPage.expectDashboardVisible();
  });
});

test.describe("Logout", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("Should be able to log out", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.logoutButton.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.email).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });
});

test.describe("Invalid login attempts", () => {
  test("Shouldnt be able to login with empty inputs", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.logIn.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.errorAlert).toBeVisible();
  });

  test("Shouldnt be able to login with incorrect email", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.email.fill("wrong@example.com");
    await loginPage.password.fill("anypassword");
    await loginPage.logIn.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.errorAlert).toBeVisible();
  });

  test("Shouldnt be able to login with incorrect password", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.email.fill(adminCredentials.email);
    await loginPage.password.fill("WrongPassword123!");
    await loginPage.logIn.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.errorAlert).toBeVisible();
  });

  test("Shouldnt be able to login with incorrect email and password", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.email.fill("wrong@example.com");
    await loginPage.password.fill(adminCredentials.password);
    await loginPage.logIn.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.errorAlert).toBeVisible();
  });
});

test.describe("Forgot password", () => {
  test("Should be able to submit forgot password form", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.forgotPasswordLink.click();
    await page.waitForLoadState("networkidle");
    await loginPage.email.fill(adminCredentials.email);
    await loginPage.resetPasswordSubmit.click();
    await page.waitForLoadState("networkidle");
    await expect(loginPage.email).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });
});
