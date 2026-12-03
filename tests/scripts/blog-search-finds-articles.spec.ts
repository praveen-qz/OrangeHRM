// Case: tests/cases/blog-search-finds-articles.md
import { test, expect } from '../helpers/site';

test('Blog search lists articles that match the search term', { tag: ['@regression', '@blog'] }, async ({ page }) => {
  await page.goto('/resources/blog');
  const search = page.getByRole('searchbox', { name: 'Search articles' }).filter({ visible: true });
  await search.fill('leave');
  await search.press('Enter');

  // The list is filtered in place: the address does not change.
  await expect(page.getByText('Results for "leave"')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Employee Leave Management: What You Need to Know' })).toBeVisible();
});
