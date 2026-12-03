import { test, expect } from '../helpers/site';

test.use({ cookieBanner: true });

test('Denying cookies closes the banner and the choice is remembered', { tag: ['@regression', '@privacy'] }, async ({ page, context }) => {
  await page.goto('/');
  const banner = page.locator('#CybotCookiebotDialog');
  await banner.getByRole('button', { name: 'Deny' }).click();
  await expect(banner).toBeHidden();

  // The consent cookie is written shortly after the banner closes.
  const consent = async () => {
    const cookie = (await context.cookies()).find((c) => c.name === 'CookieConsent');
    return decodeURIComponent(cookie?.value ?? '');
  };
  await expect.poll(consent).toContain('statistics:false');
  expect(await consent()).toContain('marketing:false');

  await page.reload();
  await expect(banner).toBeHidden();
});
