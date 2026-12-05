import { test, expect } from '@playwright/test';

test('shows required field validation when saving an empty vacancy', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill(process.env.ORANGEHRM_USERNAME!);
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue(process.env.ORANGEHRM_USERNAME!);
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(process.env.ORANGEHRM_PASSWORD!);
  // step: 1
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Recruitment', exact: true })).toBeVisible();
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.locator('li.oxd-userdropdown')).toBeVisible();
  await page.getByRole('link', { name: 'Recruitment', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Recruitment', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Vacancies', exact: true }).click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Vacancies', exact: true })).toBeVisible();
  await page.getByRole('button', { name: ' Add', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Add Vacancy', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByText('* Required', { exact: true })).toContainText("Required", { ignoreCase: true });
});
