import { test, expect } from '../helpers/site';

const policies = [
  { link: 'Privacy Policy', path: '/policies/orangehrm-privacy-policy', heading: 'OrangeHRM Privacy Policy' },
  { link: 'Service Privacy Policy', path: '/policies/orangehrm-service-privacy-policy', heading: 'OrangeHRM Service Privacy Policy' },
  { link: 'General Public License', path: '/policies/gnu-general-public-license', heading: 'License for OrangeHRM Open Source Edition' },
  { link: 'Cookie Declaration', path: '/policies/cookie-declaration', heading: 'OrangeHRM Cookie Declaration' },
];

test.describe('Footer policy links', { tag: ['@regression', '@footer'] }, () => {
  for (const { link, path, heading } of policies) {
    test(`"${link}" opens its page`, async ({ page, context }) => {
      await page.goto('/');
      await page.locator('footer').getByRole('link', { name: link, exact: true }).click();
      await expect.poll(() => context.pages().map((p) => new URL(p.url()).pathname)).toContain(path);
      const opened = context.pages().find((p) => new URL(p.url()).pathname === path)!;
      await expect(opened.getByRole('heading', { level: 1 })).toHaveText(heading);
    });
  }
});
