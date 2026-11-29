import { test, expect } from '@playwright/test';
test('classroom BFF login uses an HttpOnly session and supports frontend logout', async ({
  page,
  context,
}) => {
  await page.goto('/prompt-204');
  await page.getByRole('button', { name: 'Log in through BFF' }).click();
  await expect(page).toHaveURL(/prompt-204$/);
  await page.getByRole('button', { name: 'Read session' }).click();
  await expect(page.getByRole('status')).toContainText('Session loaded');
  expect(
    (await context.cookies()).find((cookie) => cookie.name === 'course-session')?.httpOnly,
  ).toBe(true);
  await page.getByRole('button', { name: 'Log out', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Signed out');
  await page.getByRole('button', { name: 'Read session' }).click();
  await expect(page.getByRole('status')).toContainText('No session');
});
test('Angular sends the issued XSRF token and backend accepts the matched pair', async ({
  page,
}) => {
  await page.goto('/prompt-206');
  await page.getByRole('button', { name: 'Submit protected update' }).click();
  await expect(page.getByRole('status')).toContainText('Rejected: 403');
  await page.getByRole('button', { name: 'Issue XSRF cookie' }).click();
  await expect(page.getByRole('status')).toContainText('XSRF cookie issued');
  await page.getByRole('button', { name: 'Submit protected update' }).click();
  await expect(page.getByRole('status')).toContainText(
    'Accepted with matching XSRF header and cookie',
  );
});
test('Angular removes executable HTML handlers', async ({ page }) => {
  let dialogs = 0;
  page.on('dialog', async (dialog) => {
    dialogs++;
    await dialog.dismiss();
  });
  await page.goto('/prompt-201');
  await expect(page.locator('main b')).toHaveText('Hello student');
  expect(await page.locator('main [onerror]').count()).toBe(0);
  expect(dialogs).toBe(0);
});
test('server rejects a viewer deletion even when directly requested', async ({ request }) => {
  await request.post('http://localhost:4300/api/session', { data: { role: 'viewer' } });
  const response = await request.delete('http://localhost:4300/api/products/1');
  expect(response.status()).toBe(403);
});
test('login redirect cannot leave the application', async ({ request }) => {
  const response = await request.get(
    'http://localhost:4300/bff/login?returnUrl=https://evil.invalid',
    { maxRedirects: 0 },
  );
  expect(response.status()).toBe(302);
  expect(response.headers()['location']).toBe('/prompt-204');
});
test('public configuration exposes only declared values', async ({ request }) => {
  const response = await request.get('http://localhost:4300/api/public-config');
  expect(Object.keys(await response.json()).sort()).toEqual([
    'apiBase',
    'deployment',
    'oidcClientId',
  ]);
});
test('backend rejects spoofed image content and missing CSRF token', async ({ request }) => {
  const upload = await request.post('http://localhost:4300/api/uploads', {
    multipart: {
      file: { name: 'fake.png', mimeType: 'image/png', buffer: Buffer.from('this is not a png') },
    },
  });
  expect(upload.status()).toBe(400);
  const write = await request.post('http://localhost:4300/api/secure-write', {
    data: { message: 'missing token' },
  });
  expect(write.status()).toBe(403);
});
