import { test as base, expect, type Locator, type Page } from '@playwright/test';

export { expect };

// The demo login is printed on the public login page.
export const USERNAME = process.env.ORANGEHRM_USERNAME ?? 'Admin';
export const PASSWORD = process.env.ORANGEHRM_PASSWORD ?? 'admin123';

type Cleanup = () => Promise<void>;

/**
 * Other people use the demo too, so scripts remove whatever they create. Register the removal
 * before creating the record: it runs even if the test fails, and must cope with nothing to remove.
 */
export const test = base.extend<{ cleanup: (task: Cleanup) => void }>({
  cleanup: async ({ page: _page }, use) => {
    const tasks: Cleanup[] = [];
    await use((task) => tasks.push(task));
    for (const task of tasks.reverse()) await task();
  },
});

export const url = (path: string) => `/web/index.php/${path}`;

/** A short value that keeps this run's records apart from everyone else's. */
export const unique = () => `${Date.now().toString().slice(-7)}${Math.floor(Math.random() * 90 + 10)}`;

export async function submitLogin(page: Page, username: string, password: string) {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

export async function signIn(page: Page) {
  await page.goto(url('auth/login'));
  await submitLogin(page, USERNAME, PASSWORD);
  await expect(page).toHaveURL(/\/dashboard\/index$/);
}

/** The block holding one form field, found by its exact label. */
export function field(page: Page, label: string): Locator {
  return page.locator('.oxd-input-group').filter({ has: page.getByText(label, { exact: true }) });
}

export function row(page: Page, text: string): Locator {
  return page.locator('.oxd-table-card').filter({ hasText: text });
}

export async function expectToast(page: Page, message: string) {
  await expect(page.locator('.oxd-toast').filter({ hasText: message }).first()).toBeVisible();
}

/** Resolves once a list page has finished loading its results. */
export async function waitForList(page: Page) {
  await expect(page.getByText(/Records? Found/).first()).toBeVisible();
  await expect(page.locator('.oxd-loading-spinner')).toHaveCount(0);
}

export async function deleteRow(page: Page, text: string) {
  await row(page, text).locator('button:has(.bi-trash)').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expectToast(page, 'Successfully Deleted');
  await expect(row(page, text)).toHaveCount(0);
}
