import { test, expect, url, signIn, waitForList } from '../helpers/app';

test('Nationalities list is split into pages', { tag: ['@regression', '@admin'] }, async ({ page }) => {
  await signIn(page);
  await page.goto(url('admin/nationality'));
  await waitForList(page);
  const rows = page.locator('.oxd-table-card');
  await expect(rows).toHaveCount(50);
  const firstOnPageOne = await rows.first().innerText();

  const pageTwo = page.locator('.oxd-pagination-page-item').filter({ hasText: /^2$/ });
  await pageTwo.click();
  await expect(pageTwo).toHaveClass(/selected/);
  await expect(rows.first()).not.toHaveText(firstOnPageOne);
});
