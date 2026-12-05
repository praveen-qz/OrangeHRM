import { test, expect } from '@playwright/test';

test('logout ends the session and protects the dashboard', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill(process.env.ORANGEHRM_USERNAME!);
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue(process.env.ORANGEHRM_USERNAME!);
  // step: 0

  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(process.env.ORANGEHRM_PASSWORD!);
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue(process.env.ORANGEHRM_PASSWORD!);
  // step: 1

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.waitForURL('**/web/index.php/dashboard/index');
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();

  await page.locator('span.oxd-userdropdown-tab').click();
  // step: 3

  await page.getByRole('menuitem', { name: 'Logout', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  // step: 4

  await page.goto('/web/index.php/dashboard/index');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});
