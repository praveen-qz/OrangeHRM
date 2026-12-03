import { test, expect } from '../helpers/site';

test('HR Dictionary term opens its definition', { tag: ['@regression', '@resources'] }, async ({ page }) => {
  await page.goto('/resources/hr-dictionary');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The HR Dictionary');

  // Terms open in a new tab.
  const popup = page.waitForEvent('popup');
  await page.locator('a[href="/resources/hr-dictionary/attrition"]').filter({ visible: true }).first().click();
  const term = await popup;
  await expect(term.getByRole('heading', { level: 1 })).toHaveText('Attrition Definition');
});
