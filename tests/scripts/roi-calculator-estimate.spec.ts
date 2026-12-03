// Case: tests/cases/roi-calculator-estimate.md
import { test, expect } from '../helpers/site';

test('ROI calculator shows an estimate in the currency of the chosen region', { tag: ['@regression', '@calculator'] }, async ({ page }) => {
  await page.goto('/hr-software-calculator');
  await expect(page.getByRole('button', { name: 'United States' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/a year in staff time.*\(USD\)/)).toBeVisible();

  await page.getByRole('button', { name: 'United Kingdom' }).click();
  await expect(page.getByRole('button', { name: 'United Kingdom' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/Worth about £[\d,]+ a year in staff time.*\(GBP\)/)).toBeVisible();

  const employees = page.getByLabel('Total employees');
  await employees.fill('0');
  await employees.blur();
  await expect(page.locator('#rcEmpErr')).toHaveText('Enter a number between 1 and 100,000');
});
