import { test, expect, signIn } from '../helpers/app';

test('About dialog shows the company and product version', { tag: ['@regression', '@help'] }, async ({ page }) => {
  await signIn(page);
  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'About' }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Company Name:');
  await expect(dialog).toContainText(/OrangeHRM OS \d+\.\d+/);
});
