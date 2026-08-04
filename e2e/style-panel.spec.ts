/**
 * @fileoverview Stil paneli — breakpoint, bind ve tema token
 */
import { test, expect } from "@playwright/test";

test.describe("style panel", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/fakestoreapi.com/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            title: "Style Panel Product",
            price: 12.5,
            image: "https://example.com/p.png",
          },
        ]),
      });
    });
  });

  async function openStylePanel(
    page: import("@playwright/test").Page,
    elementId = "demo-heading",
  ) {
    await page.goto("/");
    await expect(page.locator(".wm-top-bar")).toBeVisible({ timeout: 30_000 });

    const codeEditor = page.locator(".wm-code-editor-root");
    if (await codeEditor.isVisible().catch(() => false)) {
      await page.getByRole("button", { name: /^Kod editörü$|^Code editor$/i }).click();
      await expect(codeEditor).toBeHidden({ timeout: 10_000 });
    }

    const canvasEl = page.locator(`[data-wm-element-id="${elementId}"]`);
    await expect(canvasEl).toBeVisible({ timeout: 30_000 });
    await canvasEl.click({ force: true });

    const inspector = page.locator(".wm-element-properties-root");
    await expect(inspector).toBeVisible({ timeout: 15_000 });

    const styleTab = inspector.locator(".wm-element-properties-tab", { hasText: /^Stiller$/i });
    await expect(styleTab).toBeVisible();
    await styleTab.click();

    const panel = page.locator(".wm-element-style-panel-root");
    await expect(panel).toBeVisible();
    return panel;
  }

  test("3 breakpoint sekmesi görünür ve tablet viewport ile senkronize olur", async ({ page }) => {
    const panel = await openStylePanel(page);

    const mobileBtn = panel.locator('.wm-style-breakpoint-btn[data-preset="mobile"]');
    const tabletBtn = panel.locator('.wm-style-breakpoint-btn[data-preset="tablet"]');
    const baseBtn = panel.locator('.wm-style-breakpoint-btn[data-preset="base"]');
    await expect(mobileBtn).toBeVisible();
    await expect(tabletBtn).toBeVisible();
    await expect(baseBtn).toBeVisible();
    await expect(panel.locator('.wm-style-breakpoint-btn[data-preset="desktop"]')).toHaveCount(0);

    await tabletBtn.click();
    await expect(tabletBtn).toHaveClass(/is-active/);

    const topBarActive = page.locator('.wm-top-bar-viewport-btn[aria-pressed="true"]');
    await expect(topBarActive).toHaveAttribute("title", /Tablet/i);
  });

  test("üst bar viewport değişince stil paneli breakpoint senkronize olur", async ({ page }) => {
    const panel = await openStylePanel(page);

    const mobileTopBtn = page.locator('.wm-top-bar-viewport-btn[title*="Mobil"], .wm-top-bar-viewport-btn[title*="Mobile"]').first();
    await mobileTopBtn.click();

    const mobileStyleBtn = panel.locator('.wm-style-breakpoint-btn[data-preset="mobile"]');
    await expect(mobileStyleBtn).toHaveClass(/is-active/, { timeout: 10_000 });
  });

  test("border radius alanında tema token seçilebilir", async ({ page }) => {
    const panel = await openStylePanel(page, "demo-hero");

    const bordersToggle = panel.locator(".wm-sp-section-toggle", {
      hasText: /Borders|Kenarlık/i,
    });
    if (await bordersToggle.count()) {
      await bordersToggle.first().click();
    }

    const tokenSelect = panel
      .locator(".wm-sp-section-body", { hasText: /Radius|Köşe yuvarlaklığı/i })
      .getByRole("combobox", { name: /Tema token/i })
      .first();
    await expect(tokenSelect).toBeVisible({ timeout: 15_000 });
    const labels = await tokenSelect.locator("option").allTextContents();
    expect(labels.length).toBeGreaterThan(1);
    expect(labels.some((label) => label.trim() && !label.includes("Tema token"))).toBe(true);
    await tokenSelect.selectOption({ index: 1 });
  });

  test("background-color bind theme.primary canvas'ta yansır", async ({ page }) => {
    const panel = await openStylePanel(page, "demo-hero");

    const bgToggle = panel.locator(".wm-sp-section-toggle", {
      hasText: /^Background$|^Arka plan$/,
    });
    await expect(bgToggle).toBeVisible();
    await bgToggle.click();
    const bgSection = bgToggle.locator("xpath=ancestor::section[1]");
    await expect(bgSection).toHaveClass(/is-open/);
    const bindBtn = bgSection.locator(".wm-sp-field-bind").first();
    await expect(bindBtn).toBeVisible({ timeout: 15_000 });
    await bindBtn.click();

    const modal = page.locator(".wm-modal-dialog");
    await expect(modal).toBeVisible();
    const select = modal.locator(".wm-modal-select");
    await select.selectOption("theme.primary");
    await modal.getByRole("button", { name: /Uygula|Apply/i }).click();
    await expect(modal).toBeHidden({ timeout: 10_000 });

    const canvasEl = page.locator('[data-wm-element-id="demo-hero"]');
    await expect(canvasEl).toHaveAttribute("data-wm-style-binds", /theme\.primary/);

    const bgColor = await canvasEl.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bgColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(bgColor).toMatch(/rgb\(\d+, \d+, \d+\)/);
  });
});
