import { test, expect } from '../helpers/site';

test.use({ viewport: { width: 390, height: 844 } });

test('Mobile menu opens and the page has no sideways scroll', { tag: ['@regression', '@mobile'] }, async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await page.getByRole('button', { name: 'Why OrangeHRM' }).filter({ visible: true }).click();
  await expect(page.locator('#collapseWhy')).toBeVisible();
});
