// Case: tests/cases/login-invalid-credentials.md
import { test, expect, url, submitLogin, USERNAME } from '../helpers/app';

test('Wrong password is rejected', { tag: ['@regression', '@auth', '@negative'] }, async ({ page }) => {
  await page.goto(url('auth/login'));
  await submitLogin(page, USERNAME, 'not-the-password');

  await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  await expect(page).toHaveURL(/\/auth\/login$/);
});
