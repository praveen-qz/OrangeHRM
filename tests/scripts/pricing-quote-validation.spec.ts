import { test, expect, formSubmissions } from '../helpers/site';

test('Pricing quote form rejects a malformed email address', { tag: ['@regression', '@forms'] }, async ({ page, blockedPosts }) => {
  await page.goto('/pricing');
  const form = page.locator('#Form_getForm');
  await form.locator('[name="FullName"]').fill('Test User');
  const email = form.locator('[name="Email"]');
  await email.fill('user@@example');
  await form.locator('[name="Contact"]').fill('5550100');
  await form.locator('[name="Country"]').selectOption('India');
  await form.getByRole('button', { name: 'Submit' }).click();

  await expect(email).toBeFocused();
  expect(await email.evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
  expect(formSubmissions(blockedPosts)).toEqual([]);
});
