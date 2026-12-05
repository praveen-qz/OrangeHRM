import { test, expect } from '@playwright/test';

test('Directory rejects an unknown employee name', async ({ page }) => {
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
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeHidden();
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('John Doe', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Directory', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.locator('h5.oxd-text.oxd-text--h5')).toBeVisible();
  await page.getByRole('textbox', { name: 'Type for hints...', exact: true }).fill('zzzzqqq');
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('option', { name: 'No Records Found', exact: true })).toContainText("No Records Found", { ignoreCase: true });
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Invalid', { exact: true })).toContainText("Invalid", { ignoreCase: true });
});
