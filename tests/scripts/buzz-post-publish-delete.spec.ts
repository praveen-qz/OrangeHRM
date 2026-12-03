import { test, expect, url, signIn, unique, expectToast } from '../helpers/app';

test('A Buzz post can be published and deleted', { tag: ['@regression', '@buzz'] }, async ({ page, cleanup }) => {
  const message = `Automated test post ${unique()}`;
  const post = page.locator('.orangehrm-buzz-newsfeed-posts > .oxd-grid-item').filter({ hasText: message });
  // Wait for the feed to finish loading: a late response would overwrite a new post on screen.
  // The feed can be empty, so there may be no post to wait for.
  const openFeed = () => page.goto(url('buzz/viewBuzz'), { waitUntil: 'networkidle' });
  const deletePost = async () => {
    await post.locator('button:has(.bi-three-dots)').click();
    await page.getByText('Delete Post').click();
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    await expect(post).toHaveCount(0);
  };

  await signIn(page);
  cleanup(async () => {
    await openFeed();
    if (await post.count()) await deletePost();
  });

  await openFeed();
  await page.getByPlaceholder("What's on your mind?").fill(message);
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  await expectToast(page, 'Successfully Saved');
  await expect(post).toBeVisible();

  await deletePost();
});
