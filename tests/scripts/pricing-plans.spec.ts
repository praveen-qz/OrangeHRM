import { test, expect } from '../helpers/site';

test('Pricing page presents the Starter and Advanced plans', { tag: ['@regression', '@pricing'] }, async ({ page }) => {
  await page.goto('/pricing');
  await expect(page.getByRole('heading', { name: 'OrangeHRM Plans' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Compare All Features' })).toBeVisible();
  await expect(page.getByText('Unleash your business potential with fundamental HR tools')).toBeVisible();
  await expect(page.getByText('Transform your HR with a flexible platform')).toBeVisible();
  for (const category of ['People Management', 'Talent Management', 'Compensation', 'Culture']) {
    await expect(page.getByRole('heading', { name: category, exact: true }).filter({ visible: true }).first()).toBeVisible();
  }
});
