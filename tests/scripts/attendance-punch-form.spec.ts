import { test, expect } from '@playwright/test';

test('opens the attendance punch in/out form', async ({ page }) => {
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
  // step: 2
  await page.getByRole('link', { name: 'Time', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Time', exact: true })).toBeVisible();
  await page.locator('li.oxd-topbar-body-nav-tab.--parent').filter({ hasText: 'Attendance' }).click();
  // step: 4
  await page.getByRole('menuitem', { name: 'Punch In/Out', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/web\/index\.php\/attendance\/punchIn(?:[/?#]|$)/);
  await expect(page.getByRole('textbox', { name: 'Type here', exact: true })).toHaveCount(1);
  await expect(page.getByRole('textbox', { name: 'Type here', exact: true })).toBeVisible();
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'In', exact: true })).toBeVisible();
});
