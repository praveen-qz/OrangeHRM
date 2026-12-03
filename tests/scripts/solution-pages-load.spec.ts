import { test, expect } from '../helpers/site';

const solutions = [
  { path: '/solutions/people-management', heading: 'People Management' },
  { path: '/solutions/talent-management', heading: 'Talent Management' },
  { path: '/solutions/compensation', heading: 'Compensation' },
  { path: '/solutions/culture', heading: 'Culture' },
];

test.describe('Solution pages', { tag: ['@smoke', '@solutions'] }, () => {
  for (const { path, heading } of solutions) {
    test(`${heading} page loads`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    });
  }
});
