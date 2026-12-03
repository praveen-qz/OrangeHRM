import { test, expect } from '../helpers/site';

test('Contact Us page lists offices with clickable phone numbers', { tag: ['@regression', '@contact'] }, async ({ page }) => {
  await page.goto('/company/contact-us');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact Us');
  await expect(page.getByRole('heading', { name: 'Our Offices' })).toBeVisible();
  await expect(page.getByText('Secaucus, New Jersey').filter({ visible: true }).first()).toBeVisible();

  for (const number of ['+1-914-458-4254', '+1-469-432-7846', '+44-020-8133-4254', '+65-3138-4843']) {
    await expect(page.locator(`a[href="tel:${number}"]`).filter({ visible: true }).first()).toBeVisible();
  }
});
