import { test, expect, signIn } from '../helpers/app';

const widgets = [
  'Time at Work',
  'My Actions',
  'Quick Launch',
  'Buzz Latest Posts',
  'Employees on Leave Today',
  'Employee Distribution by Sub Unit',
  'Employee Distribution by Location',
];

test('Dashboard shows its widgets', { tag: ['@smoke', '@dashboard'] }, async ({ page }) => {
  await signIn(page);
  await expect(page.locator('.orangehrm-dashboard-widget-name')).toHaveText(widgets);
});
