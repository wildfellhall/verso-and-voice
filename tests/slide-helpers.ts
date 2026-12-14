import { expect, type Locator, type Page } from "@playwright/test";
export async function continueSlide(page: Page) {
  const button = page.getByRole("button", { name: "Continue", exact: true });
  await expect(button).toBeEnabled();
  await button.click();
}
export async function advanceTo(page: Page, target: Locator, limit = 35) {
  for (let i = 0; i < limit; i++) {
    if (await target.isVisible()) return;
    await continueSlide(page);
  }
  await expect(target).toBeVisible();
}
