import { test, expect } from '@playwright/test';

test('shows validation errors when saving an empty change password form', async ({ page }) => {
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
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  await page.locator('span.oxd-userdropdown-tab').click();
  // step: 3
  await page.getByRole('menuitem', { name: 'Change Password', exact: true }).click();
  // step: 4
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('* Required', { exact: true })).toContainText("Required", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Passwords do not match', { exact: true })).toContainText("Passwords do not match", { ignoreCase: true });
});
