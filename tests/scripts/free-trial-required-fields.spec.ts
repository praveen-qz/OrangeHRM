import { test, expect, formSubmissions } from '../helpers/site';

test('Free trial sign-up is not sent when left empty', { tag: ['@regression', '@forms'] }, async ({ page, blockedPosts }) => {
  await page.goto('/30-day-free-trial');
  const form = page.locator('#Form_getForm');
  for (const name of ['subdomain', 'Name', 'Email', 'Contact', 'Country']) {
    await expect(form.locator(`[name="${name}"]`)).toHaveAttribute('required', 'required');
  }

  await form.getByRole('button', { name: 'Start My Free Trial' }).click();
  await expect(form.locator('[name="subdomain"]')).toBeFocused();
  await expect(page).toHaveURL(/\/30-day-free-trial$/);
  expect(formSubmissions(blockedPosts)).toEqual([]);
});
