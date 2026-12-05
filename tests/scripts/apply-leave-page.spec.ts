import { test, expect } from '@playwright/test';

test('open the leave application page', async ({ page }) => {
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
  await page.getByRole('link', { name: 'Leave', exact: true }).click();
  // step: 3
  await page.getByRole('link', { name: 'Apply', exact: true }).click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/web\/index\.php\/leave\/applyLeave(?:[/?#]|$)/);
  await expect(page.getByText('No Leave Types with Leave Balance', { exact: true })).toHaveCount(1);
  await expect(page.getByText('No Leave Types with Leave Balance', { exact: true })).toContainText("No Leave Types with Leave Balance", { ignoreCase: true });
});
