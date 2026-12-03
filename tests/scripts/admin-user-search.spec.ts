import { test, expect, url, signIn, field, row, waitForList, USERNAME } from '../helpers/app';

test('Admin can search system users by username and reset the filter', { tag: ['@regression', '@admin'] }, async ({ page }) => {
  await signIn(page);
  await page.goto(url('admin/viewSystemUsers'));
  await waitForList(page);

  const username = field(page, 'Username').locator('input');
  await username.fill(USERNAME);
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('(1) Record Found')).toBeVisible();
  await expect(row(page, USERNAME)).toContainText('Enabled');

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(username).toHaveValue('');
});
