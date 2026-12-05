import { test, expect } from '@playwright/test';

test('view personal and contact details for the signed-in employee', async ({ page }) => {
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
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.locator('li.oxd-userdropdown')).toBeVisible();
  await page.getByRole('link', { name: 'My Info', exact: true }).click();
  // step: 3
  await page.getByRole('tab', { name: 'Contact Details', exact: true }).click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/web\/index\.php\/pim\/contactDetails\/empNumber\/7(?:[/?#]|$)/);
  await expect(page.getByRole('heading', { name: 'Contact Details', exact: true })).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Contact Details', exact: true })).toBeVisible();
});
