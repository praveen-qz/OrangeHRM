import { test, expect, signIn } from '../helpers/app';

const modules = [
  { menu: 'Admin', path: /\/admin\/viewSystemUsers$/ },
  { menu: 'PIM', path: /\/pim\/viewEmployeeList$/ },
  { menu: 'Leave', path: /\/leave\/viewLeaveList$/ },
  { menu: 'Recruitment', path: /\/recruitment\/viewCandidates$/ },
  { menu: 'Directory', path: /\/directory\/viewDirectory$/ },
  { menu: 'Buzz', path: /\/buzz\/viewBuzz$/ },
];

test('Main menu opens each module', { tag: ['@smoke', '@navigation'] }, async ({ page }) => {
  await signIn(page);
  for (const { menu, path } of modules) {
    const link = page.locator('.oxd-sidepanel').getByRole('link', { name: menu, exact: true });
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText(menu);
  }
});
