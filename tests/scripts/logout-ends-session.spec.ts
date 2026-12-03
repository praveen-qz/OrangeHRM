// Case: tests/cases/logout-ends-session.md
import { test, expect, url, signIn } from '../helpers/app';

test('Logging out ends the session', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await signIn(page);
  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/\/auth\/login$/);

  await page.goto(url('dashboard/index'));
  await expect(page).toHaveURL(/\/auth\/login$/);
});
