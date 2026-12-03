import { test as base, expect } from '@playwright/test';

export { expect };

/** POSTs that only compute a result and store nothing, so they are safe to send. */
const SAFE_POSTS = ['/api/roi/calculate'];

/**
 * orangehrm.com is a live company website. Every script imports `test` from here so that
 * a run can never create sales leads, trial sign-ups or analytics hits.
 */
export const test = base.extend<{ cookieBanner: boolean; blockedPosts: string[] }>({
  // Set with test.use({ cookieBanner: true }) when the banner itself is under test.
  cookieBanner: [false, { option: true }],

  blockedPosts: [
    async ({ context, cookieBanner }, use) => {
      const blocked: string[] = [];
      await context.route('**/*', async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        if (/google-analytics|doubleclick/.test(url.hostname)) return route.abort();
        // Cookiebot arrives through Tag Manager, so both are needed only for the banner test.
        if (!cookieBanner && /googletagmanager|cookiebot.com/.test(url.hostname)) return route.abort();
        if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method()) && !SAFE_POSTS.includes(url.pathname)) {
          if (url.hostname.endsWith('orangehrm.com')) blocked.push(url.pathname);
          return route.abort();
        }
        return route.continue();
      });
      await use(blocked);
    },
    { auto: true },
  ],
});

/** Paths of lead-capture submissions the page tried to send (all of them are blocked). */
export function formSubmissions(blockedPosts: string[]) {
  return blockedPosts.filter((path) => /\/(getForm|submitForm)$/.test(path));
}
