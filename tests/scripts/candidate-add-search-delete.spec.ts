import { test, expect, url, signIn, unique, field, row, expectToast, waitForList, deleteRow } from '../helpers/app';

test('A recruitment candidate can be added, found and deleted', { tag: ['@regression', '@recruitment'] }, async ({ page, cleanup }) => {
  const lastName = `Cand${unique()}`;
  const findCandidate = async () => {
    await page.goto(url('recruitment/viewCandidates'));
    await waitForList(page);
    await field(page, 'Candidate Name').locator('input').fill(lastName);
    const option = page.getByRole('option').filter({ hasText: /Cand|No Records Found/ });
    await expect(option.first()).toBeVisible();
    if (!(await option.first().innerText()).includes(lastName)) return false;
    await option.first().click();
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(row(page, lastName)).toHaveCount(1);
    return true;
  };

  await signIn(page);
  cleanup(async () => {
    if (await findCandidate()) await deleteRow(page, lastName);
  });

  await page.goto(url('recruitment/addCandidate'));
  await page.getByPlaceholder('First Name').fill('Qa');
  await page.getByPlaceholder('Last Name').fill(lastName);
  await field(page, 'Email').locator('input').fill(`qa.${lastName}@example.com`);
  await page.getByRole('button', { name: 'Save' }).click();
  await expectToast(page, 'Successfully Saved');
  await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible();

  expect(await findCandidate()).toBe(true);
  await deleteRow(page, lastName);
});
