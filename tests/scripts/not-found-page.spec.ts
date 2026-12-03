import { test, expect } from '../helpers/site';

test('Unknown address shows the 404 page with a way home', { tag: ['@regression', '@errors'] }, async ({ page }) => {
  const response = await page.goto('/no-such-page-xyz');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('404');

  await page.getByRole('link', { name: 'Return to Homepage' }).click();
  await expect(page).toHaveURL('/');
});
