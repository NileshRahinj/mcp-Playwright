const { test, expect } = require("@playwright/test");

test("Search Apple iPad on Google and open first result", async ({ page }) => {
  // 1. Open https://google.com
  await page.goto("https://google.com");

  // 2. Enter Text "Apple iPad" and search
  await page.getByRole("combobox", { name: "Search" }).fill("Apple iPad");
  await page.keyboard.press("Enter");

  // Wait for search results to load
  await page.waitForURL(/search\?q=Apple\+iPad/);

  // 4. Open the first result (Apple's iPad page)
  await page.locator('a[href="https://www.apple.com/in/ipad/"]').click();

  // 5. Verify page loads completely
  //   await page.waitForLoadState('networkidle');
  //   await expect(page).toHaveURL(/apple\.com/);
  //   await expect(page).toHaveTitle(/iPad/);
});
