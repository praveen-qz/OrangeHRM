// Case: tests/cases/home-page-loads.md
import { test, expect } from '../helpers/site';

test('Home page loads with its headline and main calls to action', { tag: ['@smoke', '@home'] }, async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Streamline All Your HR Needs on One Intuitive Platform');

  const nav = page.locator('#navbarNav');
  for (const name of ['Solutions', 'Why OrangeHRM', 'Resources', 'Company']) {
    await expect(nav.getByRole('button', { name, exact: true }).filter({ visible: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Book a Free Demo' }).filter({ visible: true }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Contact Sales' }).filter({ visible: true }).first()).toBeVisible();
  await expect(page.getByPlaceholder('Your email address').first()).toBeVisible();
});
