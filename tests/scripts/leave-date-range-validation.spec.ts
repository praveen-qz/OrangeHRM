import { test, expect, url, signIn } from '../helpers/app';

test('Leave list rejects a To Date that is before the From Date', { tag: ['@regression', '@leave', '@negative'] }, async ({ page }) => {
  await signIn(page);
  await page.goto(url('leave/viewLeaveList'));
  const dates = page.locator('.oxd-date-input input');
  // Wait for the default period to load before changing it.
  await expect(dates.nth(0)).toHaveValue(/^\d{4}-\d{2}-\d{2}$/);
  await expect(dates.nth(1)).toHaveValue(/^\d{4}-\d{2}-\d{2}$/);

  await dates.nth(1).fill('2020-01-01');
  await dates.nth(1).press('Tab');
  await expect(page.getByText('To date should be after from date')).toBeVisible();
});
