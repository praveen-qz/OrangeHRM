import { test, expect, url } from '../helpers/app';

test('Login form requires a username and a password', { tag: ['@regression', '@auth', '@negative'] }, async ({ page }) => {
  await page.goto(url('auth/login'));
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Required')).toHaveCount(2);
  await expect(page).toHaveURL(/\/auth\/login$/);
});
