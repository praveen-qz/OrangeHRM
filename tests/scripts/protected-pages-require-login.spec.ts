import { test, expect, url, submitLogin, USERNAME, PASSWORD } from '../helpers/app';

const pages = ['pim/viewEmployeeList', 'admin/viewSystemUsers', 'leave/viewLeaveList'];

test.describe('Pages behind the login', { tag: ['@smoke', '@auth', '@security'] }, () => {
  for (const path of pages) {
    test(`${path} sends a signed-out visitor to the login page`, async ({ page }) => {
      await page.goto(url(path));
      await expect(page).toHaveURL(/\/auth\/login$/);
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
  }

  test('Signing in afterwards returns to the requested page', async ({ page }) => {
    await page.goto(url('pim/viewEmployeeList'));
    await expect(page).toHaveURL(/\/auth\/login$/);
    await submitLogin(page, USERNAME, PASSWORD);
    await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);
  });
});
