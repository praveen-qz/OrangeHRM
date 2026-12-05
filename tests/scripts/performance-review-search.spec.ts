import { test, expect } from '@playwright/test';

test('search employee performance reviews', async ({ page }) => {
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
  await expect(page.getByRole('link', { name: 'Performance', exact: true })).toBeVisible();
  // step: 2
  await page.getByRole('link', { name: 'Performance', exact: true }).click();
  await expect(page.locator('li.oxd-topbar-body-nav-tab.--parent').filter({ hasText: 'Manage Reviews' })).toBeVisible();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Performance', exact: true })).toBeVisible();
  await page.locator('li.oxd-topbar-body-nav-tab.--parent').filter({ hasText: 'Manage Reviews' }).click();
  // step: 4
  await page.getByRole('menuitem', { name: 'Employee Reviews', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
  // step: 5
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.locator('p.oxd-text.oxd-text--p').filter({ hasText: 'No Records Found' })).toContainText("No Records Found", { ignoreCase: true });
});
