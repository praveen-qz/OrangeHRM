// Case: tests/cases/solutions-menu-navigation.md
import { test, expect } from '../helpers/site';

test('Solutions menu opens on hover and leads to HR Administration', { tag: ['@smoke', '@navigation'] }, async ({ page, context }) => {
  await page.goto('/');
  const link = page.locator('#navbarNav a[href="/solutions/people-management/hr-administration"]').filter({ visible: true });
  await expect(link).toHaveCount(0);

  await page.locator('#navbarNav').getByRole('button', { name: 'Solutions' }).filter({ visible: true }).hover();
  await expect(link.first()).toBeVisible();

  // The menu link may open in a new tab, so follow whichever page ends up on the target.
  await link.first().click();
  await expect
    .poll(() => context.pages().map((p) => new URL(p.url()).pathname))
    .toContain('/solutions/people-management/hr-administration');
});
