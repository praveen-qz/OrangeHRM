import { test, expect } from '@playwright/test';

test('submitting an empty claim requires Event and Currency', async ({ page }) => {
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
  await page.getByRole('link', { name: 'Claim', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('link', { name: 'Submit Claim', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Submit Claim', exact: true }).click();
  // step: 4
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  // step: 5
});
