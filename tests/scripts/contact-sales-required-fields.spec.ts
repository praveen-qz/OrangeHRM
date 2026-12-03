// Case: tests/cases/contact-sales-required-fields.md
import { test, expect, formSubmissions } from '../helpers/site';

test('Contact Sales form is not sent while fields are missing or invalid', { tag: ['@regression', '@forms'] }, async ({ page, blockedPosts }) => {
  await page.goto('/contact-sales');
  const form = page.locator('#Form_getForm');
  const submit = form.getByRole('button', { name: 'Contact Sales' });

  const required = ['FullName', 'Email', 'Contact', 'Country', 'CompanyName', 'JobTitle', 'NoOfEmployees', 'Comment'];
  for (const name of required) {
    await expect(form.locator(`[name="${name}"]`)).toHaveAttribute('required', 'required');
  }

  await submit.click();
  await expect(form.locator('[name="FullName"]')).toBeFocused();

  await form.locator('[name="FullName"]').fill('Test User');
  const email = form.locator('[name="Email"]');
  await email.fill('not-an-email');
  await submit.click();
  expect(await email.evaluate((el: HTMLInputElement) => el.validity.typeMismatch)).toBe(true);

  await expect(page).toHaveURL(/\/contact-sales$/);
  expect(formSubmissions(blockedPosts)).toEqual([]);
});
