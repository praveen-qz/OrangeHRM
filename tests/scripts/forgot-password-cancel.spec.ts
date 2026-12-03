import { test, expect, url } from '../helpers/app';

// Stops short of requesting a reset, which would affect the shared demo account.
test('Forgot password opens the reset form and can be cancelled', { tag: ['@regression', '@auth'] }, async ({ page }) => {
  await page.goto(url('auth/login'));
  await page.getByText('Forgot your password?').click();
  await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();

  await page.getByRole('button', { name: 'Reset Password' }).click();
  await expect(page.getByText('Required')).toBeVisible();

  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page).toHaveURL(/\/auth\/login$/);
});
