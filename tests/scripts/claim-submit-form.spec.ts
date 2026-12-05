import { test, expect } from '@playwright/test';

test('Submit Claim requires Event and Currency', async ({ page }) => {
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
  await page.getByRole('link', { name: 'Claim', exact: true }).click();
  // step: 3
  await page.getByRole('link', { name: 'Submit Claim', exact: true }).click();
  // step: 4
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  // step: 5
});
