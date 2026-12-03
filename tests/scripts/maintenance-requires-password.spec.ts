import { test, expect, url, signIn } from '../helpers/app';

test('Maintenance area asks for the password again and rejects a wrong one', { tag: ['@regression', '@security', '@negative'] }, async ({ page }) => {
  await signIn(page);
  await page.goto(url('maintenance/purgeEmployee'));
  await expect(page.getByRole('heading', { name: 'Administrator Access' })).toBeVisible();

  await page.locator('input[name="password"]').fill('not-the-password');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByRole('alert')).toContainText('Invalid credentials');
});
