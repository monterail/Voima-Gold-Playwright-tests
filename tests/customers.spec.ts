import { test, expect } from "@playwright/test";
import { login } from "./helpers/auth";
import customersPage from "./pages/customersPage";

test.describe("Customers", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });
  test.only("Should be able to see list of identities", async ({ page }) => {
    const custumersPage = new customersPage(page);
    await custumersPage.customersMenuLink.hover();
    await custumersPage.identitiesLink.click();
    await expect(custumersPage.identitiesPageTitle).toBeVisible();
    await expect(custumersPage.columnId).toBeVisible();
    await expect(custumersPage.columnCreatedAt).toBeVisible();
    await expect(custumersPage.columnNationalities).toBeVisible();
    await expect(custumersPage.columnStatus).toBeVisible();
    await expect(custumersPage.columnTags).toBeVisible();
  });
});
