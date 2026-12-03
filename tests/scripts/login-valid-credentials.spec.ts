// Case: tests/cases/login-valid-credentials.md
import { test, expect, signIn } from '../helpers/app';

test('Admin can log in and reach the Dashboard', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await signIn(page);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.locator('.oxd-userdropdown-tab')).toBeVisible();
});
