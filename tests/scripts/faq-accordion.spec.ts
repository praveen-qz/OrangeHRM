import { test, expect } from '../helpers/site';

test('Home page FAQ answers expand and collapse', { tag: ['@regression', '@home'] }, async ({ page }) => {
  await page.goto('/');
  const question = page.getByRole('button', { name: 'Is there a free trial?' });
  await expect(question).toHaveAttribute('aria-expanded', 'false');
  const answer = page.locator(`${await question.getAttribute('data-bs-target')}`);
  await expect(answer).toBeHidden();

  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await expect(answer).toBeVisible();

  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'false');
  await expect(answer).toBeHidden();
});
