/**
 * @fileoverview Canvas resize tutamaçları e2e
 */
import { test, expect } from "@playwright/test";

test.describe("canvas resize", () => {
  test("öğe seçilince çift tıkla resize tutamaçları görünür", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".wm-top-bar")).toBeVisible({ timeout: 30_000 });

    const codeEditor = page.locator(".wm-code-editor-root");
    if (await codeEditor.isVisible().catch(() => false)) {
      await page.getByRole("button", { name: /^Kod editörü$|^Code editor$/i }).click();
      await expect(codeEditor).toBeHidden({ timeout: 10_000 });
    }

    const target = page.locator('[data-wm-element-id="demo-hero"]');
    await expect(target).toBeVisible({ timeout: 30_000 });
    await target.click({ force: true });
    await target.dblclick({ force: true });

    const handles = page.locator(".wm-canvas-resize-handle");
    await expect(handles.first()).toBeVisible({ timeout: 10_000 });
    expect(await handles.count()).toBeGreaterThanOrEqual(4);
  });
});
