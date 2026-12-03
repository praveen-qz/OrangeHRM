import { test, expect } from '../helpers/site';

const path = '/why-orangehrm/our-customers/case-studies/hawkeye-group-transforms-hr-with-orangehrm';

test('A customer case study can be opened from the list', { tag: ['@regression', '@customers'] }, async ({ page, context }) => {
  await page.goto('/why-orangehrm/our-customers/case-studies');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Customer Success Stories');

  await page.locator(`a[href$="${path}"]`).filter({ visible: true }).first().click();
  await expect.poll(() => context.pages().map((p) => new URL(p.url()).pathname)).toContain(path);
  const study = context.pages().find((p) => new URL(p.url()).pathname === path)!;
  await expect(study.getByRole('heading', { level: 1 })).toContainText('Hawkeye Group');
});
