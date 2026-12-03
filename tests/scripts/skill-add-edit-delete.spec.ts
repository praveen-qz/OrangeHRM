import { test, expect, url, signIn, unique, field, row, expectToast, waitForList, deleteRow } from '../helpers/app';

test('A skill can be added, edited and deleted', { tag: ['@regression', '@admin'] }, async ({ page, cleanup }) => {
  const name = `QA Skill ${unique()}`;
  const openList = async () => {
    await page.goto(url('admin/viewSkills'));
    await waitForList(page);
  };

  await signIn(page);
  cleanup(async () => {
    await openList();
    if (await row(page, name).count()) await deleteRow(page, name);
  });

  await openList();
  await page.getByRole('button', { name: 'Add' }).click();
  await field(page, 'Name').locator('input').fill(name);
  await page.getByRole('button', { name: 'Save' }).click();
  await expectToast(page, 'Successfully Saved');
  await waitForList(page);

  await row(page, name).locator('button:has(.bi-pencil-fill)').click();
  // Wait for the saved name to load, or the form overwrites what is typed.
  await expect(field(page, 'Name').locator('input')).toHaveValue(name);
  await field(page, 'Description').locator('textarea').fill('Edited by an automated test');
  await page.getByRole('button', { name: 'Save' }).click();
  await expectToast(page, 'Successfully Updated');
  await waitForList(page);
  await expect(row(page, name)).toContainText('Edited by an automated test');

  await deleteRow(page, name);
});
