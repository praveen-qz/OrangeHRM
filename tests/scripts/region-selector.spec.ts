import { test, expect } from '../helpers/site';

test('Region selector switches to the United States site', { tag: ['@regression', '@navigation'] }, async ({ page }) => {
  await page.goto('/');
  await page.locator('#headerLanguageBar').click();
  const menu = page.locator('#regionSelectDropdown');
  await expect(menu).toBeVisible();

  await menu.getByTitle('United States').click();
  await expect(page).toHaveURL(/\/hr-software-usa$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Modern US Workforce');
});
