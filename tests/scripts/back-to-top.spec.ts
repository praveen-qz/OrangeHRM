import { test, expect } from '../helpers/site';

test('Back to top button appears at the footer and returns to the top', { tag: ['@regression', '@home'] }, async ({ page }) => {
  await page.goto('/');
  const button = page.locator('#backToTop');
  await expect(button).toBeHidden();

  // The site shows the button only once the footer is on screen.
  await page.locator('.footer-top-main').scrollIntoViewIfNeeded();
  await expect(button).toBeVisible();
  await button.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
