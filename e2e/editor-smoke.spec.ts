/**
 * @fileoverview Playwright smoke — editör açılır, önizleme overlay Esc ile kapanır
 */
import { test, expect } from "@playwright/test";

test.describe("webmodules editor smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/fakestoreapi.com/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            title: "Smoke Product",
            price: 9.99,
            image: "https://example.com/p.png",
          },
        ]),
      });
    });
  });

  test("editör açılır, önizleme overlay Esc ile kapanır", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(".wm-top-bar")).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#wm")).toContainText(/Ana Sayfa|Demo|Smoke|Ürün|Product|Hakkında/i, {
      timeout: 30_000,
    });

    const previewBtn = page.locator(
      'button[aria-label="Önizleme"], button[title="Önizleme"], button[aria-label="Preview"], button[title="Preview"]',
    );
    await expect(previewBtn.first()).toBeVisible();
    await previewBtn.first().click();

    const overlay = page.locator(".wm-simulator-overlay");
    await expect(overlay).toBeVisible({ timeout: 15_000 });

    await page.keyboard.press("Escape");
    await expect(overlay).toBeHidden({ timeout: 10_000 });
  });
});
