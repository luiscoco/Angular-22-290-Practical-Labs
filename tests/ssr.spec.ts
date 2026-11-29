import { test, expect } from '@playwright/test';
test('incremental widget replays the activating interaction once', async ({ page }) => {
  await page.goto('http://localhost:4202/prompt-187');
  await page.getByRole('button', { name: 'Widget clicks: 0' }).click();
  await expect(page.getByRole('button', { name: 'Widget clicks: 1' })).toBeVisible();
});
test('opt-in broken hydration provides concrete mismatch evidence', async ({ page }) => {
  const evidence: string[] = [];
  page.on('pageerror', (error) => evidence.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') evidence.push(message.text());
  });
  await page.goto('http://localhost:4202/prompt-270?breakHydration=1');
  await expect.poll(() => evidence.some((message) => /NG05\d+/.test(message))).toBe(true);
});
test('SSR HTML contains meaningful content before JavaScript', async ({ request }) => {
  const response = await request.get('http://localhost:4202/prompt-181');
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain(
    'This text is present in the HTTP document before JavaScript runs.',
  );
});
test('SSR head includes metadata and structured data', async ({ request }) => {
  const html = await (await request.get('http://localhost:4202/prompt-189')).text();
  expect(html).toContain('Signals course | Angular learning studio');
  expect(html).toContain('application/ld+json');
  expect(html).toContain('https://example.edu/courses/signals');
});
test('corrected hydration view remains interactive without mismatch', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('http://localhost:4202/prompt-185');
  await expect(page.locator('#hydration-proof')).toContainText(
    'Browser rendering and hydration completed',
  );
  await page.getByRole('button', { name: 'Clicks: 0' }).click();
  await expect(page.getByRole('button', { name: 'Clicks: 1' })).toBeVisible();
  expect(errors).toEqual([]);
});
test('safe debugging route hydrates through Angular state', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('http://localhost:4202/prompt-270');
  await expect(page.locator('#hydration-target')).toContainText(
    'Hydrated safely through Angular state',
  );
  expect(errors).toEqual([]);
});
