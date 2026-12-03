import { test, expect, url, signIn } from '../helpers/app';

test('An employee cannot be saved without a first and last name', { tag: ['@regression', '@pim', '@negative'] }, async ({ page }) => {
  await signIn(page);
  await page.goto(url('pim/addEmployee'));
  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.locator('.oxd-input-field-error-message')).toHaveText(['Required', 'Required']);
  await expect(page).toHaveURL(/\/pim\/addEmployee$/);
});
