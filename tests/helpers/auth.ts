import { Page } from "@playwright/test";
import { adminCredentials } from "../fixtures/admin_credentials";
import LoginPage from "../pages/loginPage";

export async function login(page: Page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginWith(adminCredentials.email, adminCredentials.password);
  await loginPage.expectDashboardVisible();
}
