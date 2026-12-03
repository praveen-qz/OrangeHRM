// Case: tests/cases/employee-add-search-delete.md
import { test, expect, url, signIn, unique, field, row, expectToast, waitForList, deleteRow } from '../helpers/app';

test('A new employee can be added, found and deleted', { tag: ['@smoke', '@pim'] }, async ({ page, cleanup }) => {
  const id = unique();
  const lastName = `Auto${id}`;
  const findEmployee = async () => {
    await page.goto(url('pim/viewEmployeeList'));
    await waitForList(page);
    await field(page, 'Employee Id').locator('input').fill(id);
    await page.getByRole('button', { name: 'Search' }).click();
    await waitForList(page);
  };

  await signIn(page);
  cleanup(async () => {
    await findEmployee();
    if (await row(page, id).count()) await deleteRow(page, id);
  });

  await page.goto(url('pim/addEmployee'));
  await page.getByPlaceholder('First Name').fill('Qa');
  await page.getByPlaceholder('Last Name').fill(lastName);
  await field(page, 'Employee Id').locator('input').fill(id);
  await page.getByRole('button', { name: 'Save' }).click();
  await expectToast(page, 'Successfully Saved');
  await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);

  await findEmployee();
  await expect(row(page, id)).toContainText(lastName);
  await deleteRow(page, id);
});
