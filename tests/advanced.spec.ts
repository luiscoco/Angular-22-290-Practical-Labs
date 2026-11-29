import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('stable Service and Injectable decorators both provide real injected pricing', async ({
  page,
}) => {
  await page.goto('/prompt-072');
  await page.getByRole('spinbutton', { name: 'Quantity' }).fill('3');
  await expect(page.locator('main')).toContainText('Injectable total: 36');
  await expect(page.locator('main')).toContainText('Service total: 36');
  await page
    .locator('main')
    .screenshot({ path: 'docs/screenshots/prompt-072.png', animations: 'disabled' });
});
test('dynamic input remains reactive after creation', async ({ page }) => {
  await page.goto('/prompt-241');
  await page.getByRole('button', { name: 'Create bound card' }).click();
  await page.getByRole('textbox', { name: 'Parent title' }).fill('Updated without recreation');
  await expect(page.locator('dynamic-course-card')).toContainText('Updated without recreation');
});
test('dynamic output is removed with its child', async ({ page }) => {
  await page.goto('/prompt-242');
  await page.getByRole('button', { name: 'Create emitting card' }).click();
  await page.getByRole('button', { name: 'Save dynamic course' }).click();
  await expect(page.locator('main pre')).toContainText('Saved course');
  await page.getByRole('button', { name: 'Destroy emitting card' }).click();
  await expect(page.locator('dynamic-save-card')).toHaveCount(0);
});
test('detached view is owned and cleaned up on navigation', async ({ page }) => {
  await page.goto('/prompt-245');
  await page.getByRole('button', { name: 'Attach external notice' }).click();
  await page.getByRole('button', { name: 'Notice clicks: 0' }).click();
  await expect(page.getByRole('button', { name: 'Notice clicks: 1' })).toBeVisible();
  await page.locator('nav').getByRole('link').filter({ hasText: '241' }).click();
  await expect(page.locator('detached-course-notice')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Externally hosted Angular view' })).toHaveCount(
    0,
  );
});
test('boundary retries only after its cause is repaired', async ({ page }) => {
  await page.goto('/prompt-252');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Retry boundary' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Correct external failure condition' }).click();
  await page.getByRole('button', { name: 'Retry boundary' }).click();
  await expect(page.locator('main')).toContainText('Risky view recovered');
});
test('unrelated query changes do not reload a scalar route resource', async ({ page }) => {
  let count = 0;
  page.on('request', (request) => {
    if (request.url().includes('/api/courses/signals')) count++;
  });
  await page.goto('/prompt-248');
  await expect(page.locator('main')).toContainText('Signals');
  const initial = count;
  await page.getByRole('link', { name: 'Change unrelated panel query' }).click();
  await expect(page).toHaveURL(/panel=notes/);
  expect(count).toBe(initial);
});
test('Signal dependency fix updates while untracked derivation stays stale', async ({ page }) => {
  await page.goto('/prompt-269');
  await page.getByRole('button', { name: 'Count: 1' }).click();
  await expect(page.locator('main')).toContainText('Broken untracked derivation: 2');
  await expect(page.locator('main')).toContainText('Correct tracked derivation: 4');
});
test('Aria explicit tabs retain selection until activation', async ({ page }) => {
  await page.goto('/prompt-178');
  const first = page.getByRole('tab', { name: 'Overview', exact: true });
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Code', exact: true })).toBeFocused();
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('tab', { name: 'Code', exact: true })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});
test('search and create persist through the actual API', async ({ page }) => {
  const name = 'Browser product ' + Date.now();
  await page.goto('/prompt-219');
  await page.getByRole('textbox', { name: 'New product name' }).fill(name);
  await page.getByRole('button', { name: 'Create product', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search inventory' }).fill(name);
  await page.getByRole('button', { name: 'Search inventory', exact: true }).click();
  await expect(page.locator('main li')).toHaveText(name);
});
test('offline queue persists and is cleared only after acknowledgment', async ({
  page,
  context,
}) => {
  await page.goto('/prompt-227');
  await page.getByRole('textbox', { name: 'Product name' }).fill('Queued ' + Date.now());
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Queue edit locally' }).click();
  await expect(page.locator('main pre')).toContainText('Queued');
  await page.getByRole('button', { name: 'Synchronize', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('pending updates retained');
  await context.setOffline(false);
  await page.reload();
  await expect(page.locator('main pre')).toContainText('Queued');
  await page.getByRole('button', { name: 'Synchronize', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('All queued edits acknowledged');
  await expect(page.locator('main pre')).toHaveText('[]');
});
test('default quality playground has no serious accessibility violations', async ({ page }) => {
  await page.goto('/prompt-220');
  const audit = await new AxeBuilder({ page }).include('main').analyze();
  expect(
    audit.violations.filter((issue) => ['serious', 'critical'].includes(issue.impact ?? '')),
  ).toEqual([]);
});
for (const reducedMotion of ['no-preference', 'reduce'] as const)
  test('route outcome is stable with motion ' + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/prompt-260');
    await page.getByRole('link', { name: 'First route state' }).click();
    await expect(page.getByRole('heading', { name: 'Route state: one' })).toBeVisible();
    await page.getByRole('link', { name: 'Second route state' }).click();
    await expect(page.getByRole('heading', { name: 'Route state: two' })).toBeVisible();
  });
