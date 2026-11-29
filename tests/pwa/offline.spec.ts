import { test, expect } from '@playwright/test';
test('production worker caches a public catalog and supports offline reads', async ({
  page,
  context,
}) => {
  test.setTimeout(90000);
  await page.goto('/prompt-226');
  await page.getByRole('button', { name: 'Load cached catalog' }).click();
  await expect(page.locator('main pre')).toContainText('Book');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), {
          once: true,
        }),
      );
  });
  await page.getByRole('button', { name: 'Load cached catalog' }).click();
  await expect(page.locator('main pre')).toContainText('Book');
  await context.setOffline(true);
  const [cached] = await Promise.all([
    page.waitForResponse((response) => new URL(response.url()).pathname === '/api/public/catalog'),
    page.getByRole('button', { name: 'Load cached catalog' }).click(),
  ]);
  expect(cached.ok()).toBe(true);
  expect(cached.fromServiceWorker()).toBe(true);
  expect(JSON.stringify(await cached.json())).toContain('Book');
  await expect(page.getByRole('status')).toContainText('Catalog loaded');
  await expect(page.locator('main pre')).toContainText('Book');
});
test('production document sends a fresh nonce and restrictive CSP', async ({ request }) => {
  const first = await request.get('/prompt-203');
  const second = await request.get('/prompt-203');
  const policy = first.headers()['content-security-policy'];
  expect(policy).toContain("require-trusted-types-for 'script'");
  expect(policy).not.toBe(second.headers()['content-security-policy']);
  expect(await first.text()).toContain('ngCspNonce=');
});
