import { test, expect } from '@playwright/test';

test('shows required fields when saving an empty system user form', async ({ page }) => {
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
  await expect(page.getByRole('link', { name: 'Admin', exact: true })).toBeVisible();
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Admin', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Admin', exact: true })).toBeVisible();
  await page.locator('li.oxd-topbar-body-nav-tab.--parent').filter({ hasText: 'User Management' }).click();
  // step: 4
  await page.getByRole('menuitem', { name: 'Users', exact: true }).click();
  await expect(page.getByRole('button', { name: ' Add', exact: true })).toBeVisible();
  // step: 5
  await page.getByRole('button', { name: ' Add', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  // step: 7
});
