import { test, expect } from '@playwright/test';

test('shows required field errors when saving an empty vacancy', async ({ page }) => {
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
  await page.getByRole('link', { name: 'Recruitment', exact: true }).click();
  // step: 3
  // step: 4
  await page.getByRole('button', { name: ' Add', exact: true }).click();
  // step: 5
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByText('* Required', { exact: true })).toContainText("Required", { ignoreCase: true });
});
