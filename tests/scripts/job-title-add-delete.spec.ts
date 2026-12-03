// Case: tests/cases/job-title-add-delete.md
import { test, expect, url, signIn, unique, field, row, expectToast, waitForList, deleteRow } from '../helpers/app';

test('Job titles must be unique and can be added and deleted', { tag: ['@regression', '@admin'] }, async ({ page, cleanup }) => {
  const title = `QA Title ${unique()}`;
  const openList = async () => {
    await page.goto(url('admin/viewJobTitleList'));
    await waitForList(page);
  };

  await signIn(page);
  cleanup(async () => {
    await openList();
    if (await row(page, title).count()) await deleteRow(page, title);
  });

  await openList();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  const group = field(page, 'Job Title');
  await expect(group.getByText('Required')).toBeVisible();

  await group.locator('input').fill(title);
  await expect(group.locator('.oxd-input-field-error-message')).toHaveCount(0);
  await page.getByRole('button', { name: 'Save' }).click();
  await expectToast(page, 'Successfully Saved');
  await waitForList(page);
  await expect(row(page, title)).toHaveCount(1);

  await page.getByRole('button', { name: 'Add' }).click();
  await group.locator('input').fill(title);
  await expect(group.getByText('Already exists')).toBeVisible();

  await openList();
  await deleteRow(page, title);
});
