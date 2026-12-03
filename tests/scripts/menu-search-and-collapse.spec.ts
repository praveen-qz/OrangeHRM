import { test, expect, signIn } from '../helpers/app';

test('Side menu can be filtered and collapsed', { tag: ['@regression', '@navigation'] }, async ({ page }) => {
  await signIn(page);
  const items = page.locator('.oxd-main-menu-item');
  await expect(items).toHaveCount(12);

  await page.getByPlaceholder('Search').fill('recru');
  await expect(items).toHaveText(['Recruitment']);
  await page.getByPlaceholder('Search').fill('');
  await expect(items).toHaveCount(12);

  const panel = page.locator('.oxd-sidepanel');
  await expect(panel).not.toHaveClass(/toggled/);
  await page.locator('.oxd-main-menu-button').click();
  await expect(panel).toHaveClass(/toggled/);
});
