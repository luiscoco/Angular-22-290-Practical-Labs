import { test, expect } from '@playwright/test';
test('Angular performs authenticated .NET inventory CRUD through its real UI', async ({
  page,
  context,
}) => {
  const name = 'Inventory browser ' + Date.now();
  await page.goto('/prompt-239');
  await page.getByRole('button', { name: 'Connect classroom manager session' }).click();
  await expect(page.getByRole('status')).toContainText('Authenticated .NET session');
  const cookies = await context.cookies();
  expect(cookies.find((cookie) => cookie.name === 'Inventory.Session')?.httpOnly).toBe(true);
  await expect(page.getByRole('button', { name: 'Next inventory page' })).toBeEnabled();
  await page.getByRole('button', { name: 'Next inventory page' }).click();
  await expect(page.locator('main')).toContainText('page 2');
  await page.getByRole('button', { name: 'Previous inventory page' }).click();
  await expect(page.locator('main')).toContainText('page 1');
  await page.getByRole('textbox', { name: 'Search inventory', exact: true }).fill(name);
  await page.getByRole('button', { name: 'Load inventory', exact: true }).click();
  await page.getByRole('textbox', { name: 'New item', exact: true }).fill(name);
  await page.getByRole('button', { name: 'Create inventory item' }).click();
  const row = page.getByRole('row').filter({ hasText: name });
  await expect(row).toHaveCount(1);
  await expect(row.locator('td').nth(1)).toHaveText('10');
  await row.getByRole('button', { name: 'Restock ' + name, exact: true }).click();
  await expect(row.locator('td').nth(1)).toHaveText('11');
  await page
    .locator('main')
    .screenshot({ path: 'docs/screenshots/prompt-239.png', animations: 'disabled' });
  await row.getByRole('button', { name: 'Delete ' + name, exact: true }).click();
  await expect(row).toHaveCount(0);
});
test('tenant membership and project persistence are enforced through the capstone UI', async ({
  page,
}) => {
  const project = 'Tenant project ' + Date.now();
  await page.goto('/prompt-240');
  await page.getByRole('button', { name: 'Sign in as classroom instructor' }).click();
  await expect(page.locator('main pre')).toContainText('alpha');
  await page.getByRole('textbox', { name: 'Project draft' }).fill(project);
  await page.getByRole('button', { name: 'Save tenant project' }).click();
  await expect(page.locator('main pre')).toContainText(project);
  await page
    .locator('main')
    .screenshot({ path: 'docs/screenshots/prompt-240.png', animations: 'disabled' });
  await page.getByRole('combobox', { name: 'Tenant', exact: true }).selectOption('beta');
  await page.getByRole('button', { name: 'Load tenant dashboard' }).click();
  await expect(page.getByRole('status')).toContainText('Tenant access denied: 403');
  await expect(page.locator('main pre')).not.toContainText(project);
});
