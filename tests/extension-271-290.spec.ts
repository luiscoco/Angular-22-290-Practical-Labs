import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('271 observable resource cancels obsolete searches and recovers', async ({ page }) => {
  await page.goto('/prompt-271');
  const search = page.getByRole('textbox', { name: 'Search term' });
  await search.fill('obsolete');
  await search.fill('current');
  await expect(page.locator('main')).toContainText('Result: current');
  await expect(page.locator('main')).not.toContainText('Result: obsolete');
  await page.getByRole('button', { name: 'Simulate failure' }).click();
  await expect(page.getByRole('alert')).toContainText('Controlled local failure');
  await page.getByRole('button', { name: 'Recover resource' }).click();
  await expect(page.locator('main')).toContainText('Result: current');
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('272 observable child outputs reach the parent once', async ({ page }) => {
  await page.goto('/prompt-272');
  await page.getByRole('button', { name: 'Emit observable save' }).click({ clickCount: 2 });
  await expect(page.locator('main pre')).toHaveText(/\[\s*"Save 1",\s*"Save 2"\s*\]/);
});

test('273 text and Blob resources deliver a real downloadable file', async ({ page }) => {
  await page.goto('/prompt-273');
  await expect(page.locator('main pre')).toContainText('plain text and binary Blobs');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download lesson note' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('course-note.txt');
  expect(await readFile((await download.path())!, 'utf8')).toContain('plain text and binary Blobs');
});

test('274 render read phase observes the preceding write', async ({ page }) => {
  await page.goto('/prompt-274');
  await page.getByRole('slider', { name: 'Box width' }).press('End');
  await expect(page.getByRole('status')).toContainText('Measured width: 360 px');
});

test('275 typed context selects policies for successful HTTP requests', async ({ page }) => {
  await page.goto('/prompt-275');
  for (const name of ['Load with tracing', 'Load without tracing']) {
    const response = page.waitForResponse((r) => r.url().includes('/api/public/catalog'));
    await page.getByRole('button', { name, exact: true }).click();
    expect((await response).ok()).toBe(true);
  }
  await expect(page.locator('main pre')).toContainText('Trace enabled');
  await expect(page.locator('main pre')).toContainText('Trace skipped');
});

test('276 both independently scoped HTTP backends load real responses', async ({ page }) => {
  await page.goto('/prompt-276');
  await page.getByRole('button', { name: 'Load with Fetch' }).click();
  await expect(page.locator('fetch-client pre')).toContainText('Response');
  await page.getByRole('button', { name: 'Load with XHR' }).click();
  await expect(page.locator('xhr-client pre')).toContainText('Response');
});

test('277 CanMatch false falls through to the standard route', async ({ page }) => {
  await page.goto('/prompt-277');
  await page.getByRole('button', { name: 'Open selected variant' }).click();
  await expect(page.locator('main')).toContainText('Standard variant selected');
  await page.getByRole('checkbox', { name: 'Enable advanced variant' }).check();
  await page.getByRole('button', { name: 'Open selected variant' }).click();
  await expect(page.locator('main')).toContainText('Advanced variant selected');
});

test('278 resolver errors redirect through the navigation error handler', async ({ page }) => {
  await page.goto('/prompt-278');
  await page.getByRole('link', { name: 'Open failing resolver' }).click();
  await expect(page).toHaveURL(/prompt-278\/recovered$/);
  await expect(page.getByRole('status')).toContainText('Navigation recovered');
});

test('279 submission gates invalid input and completes one valid save', async ({ page }) => {
  await page.goto('/prompt-279');
  await page.getByRole('button', { name: 'Save registration' }).click();
  await expect(page.getByRole('status')).toContainText('Validation prevented submission');
  await page.getByRole('textbox', { name: 'Student name' }).fill('Ada');
  await page.getByRole('button', { name: 'Save registration' }).click();
  await expect(page.getByRole('status')).toContainText('Saved Ada');
  await expect(page.locator('main')).toContainText('Completed saves: 1');
});

test('280 schema field metadata remains reactive', async ({ page }) => {
  await page.goto('/prompt-280');
  await expect(page.locator('#name-help')).toHaveText('Enter your name.');
  await page.getByRole('button', { name: 'Toggle detailed help' }).click();
  await expect(page.locator('#name-help')).toContainText('course certificate');
});

test('281 reusable schemas validate new items and conditional business data', async ({ page }) => {
  await page.goto('/prompt-281');
  await page.getByRole('textbox', { name: 'Contact 1 email' }).fill('ada@example.com');
  await expect(page.getByRole('status')).toContainText('Form valid: true');
  await page.getByRole('checkbox', { name: 'Business registration' }).check();
  await expect(page.getByRole('status')).toContainText('Form valid: false');
  await page.getByRole('textbox', { name: 'Tax ID' }).fill('DEMO123');
  await expect(page.getByRole('status')).toContainText('Form valid: true');
  await page.getByRole('button', { name: 'Add contact' }).click();
  await expect(page.getByRole('textbox', { name: 'Contact 2 email' })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Form valid: false');
});

test('282 validated JSON changes the actual form and rejects invalid input', async ({ page }) => {
  await page.goto('/prompt-282');
  await page
    .getByRole('textbox', { name: 'Field configuration' })
    .fill(JSON.stringify([{ name: 'course', label: 'Course title', required: true }]));
  await page.getByRole('button', { name: 'Apply JSON configuration' }).click();
  await expect(page.getByRole('textbox', { name: 'Student name', exact: true })).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Course title', exact: true }).fill('Angular');
  await expect(page.locator('main')).toContainText('Form valid: true');
  await page.getByRole('textbox', { name: 'Field configuration' }).fill('{invalid');
  await page.getByRole('button', { name: 'Apply JSON configuration' }).click();
  await expect(page.getByRole('status')).toContainText('Invalid field configuration');
  await expect(page.getByRole('textbox', { name: 'Course title', exact: true })).toHaveValue(
    'Angular',
  );
});

test('283 initial server HTML receives request context from the Node handler', async ({
  request,
}) => {
  const response = await request.get('http://localhost:4202/prompt-283');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toContain('Udemy Angular');
  expect(html).toMatch(/Request ID: [a-f0-9-]{36}/);
});

test('284 response initialization sets actual document statuses and headers', async ({
  request,
}) => {
  const normal = await request.get('http://localhost:4202/prompt-284');
  const missing = await request.get('http://localhost:4202/prompt-284?missing=1');
  expect(normal.status()).toBe(200);
  expect(missing.status()).toBe(404);
  expect(missing.headers()['x-course-lesson']).toBe('284');
  expect(await missing.text()).toContain('Course record not found');
});

test('285 concurrent SSR requests cannot share tenant state', async ({ request }) => {
  const values = await Promise.all(
    ['alpha', 'beta'].map(async (tenant) => {
      const response = await request.get('http://localhost:4202/prompt-285', {
        headers: { 'X-Classroom-Tenant': tenant },
      });
      expect(response.ok()).toBe(true);
      return response.text();
    }),
  );
  expect(values[0]).toContain('Classroom tenant: alpha');
  expect(values[0]).not.toContain('Classroom tenant: beta');
  expect(values[1]).toContain('Classroom tenant: beta');
  expect(values[1]).not.toContain('Classroom tenant: alpha');
});

test('286 custom transfer state survives hydration and is released', async ({ page }) => {
  await page.goto('http://localhost:4202/prompt-286?course=Signals');
  await expect(page.locator('body')).toContainText('Server prepared Signals');
  await expect(page.locator('body')).toContainText('Transfer entry released: true');
});

test('287 injector replacement and destruction invoke cleanup', async ({ page }) => {
  await page.goto('/prompt-287');
  await page.getByRole('button', { name: 'Create plugin scope' }).click();
  await expect(page.locator('main')).toContainText('Active scope: plugin-1');
  await page.getByRole('button', { name: 'Create plugin scope' }).click();
  await expect(page.locator('main pre')).toContainText('Destroyed plugin-1');
  await page.getByRole('button', { name: 'Destroy plugin scope' }).click();
  await expect(page.locator('main pre')).toContainText('Destroyed plugin-2');
  await expect(page.locator('main')).toContainText('Active scope: none');
});

test('288 resolution modifiers select the real provider owners', async ({ page }) => {
  await page.goto('/prompt-288');
  await expect(page.locator('lookup-child')).toContainText('Self: child');
  await expect(page.locator('lookup-child')).toContainText('Parent: parent');
  await expect(page.locator('lookup-child')).toContainText('Optional missing: null');
});

test('289 typed multi providers compose both formatting plugins', async ({ page }) => {
  await page.goto('/prompt-289');
  await page.getByRole('textbox', { name: 'Source text' }).fill('signals');
  await expect(page.locator('main')).toContainText('Uppercase: SIGNALS');
  await expect(page.locator('main')).toContainText('Brackets: [signals]');
});

test('290 tracked asynchronous work renders its final Signal state', async ({ page }) => {
  await page.goto('/prompt-290');
  await page.getByRole('button', { name: 'Start tracked work' }).click();
  await expect(page.getByRole('status')).toHaveText('Async lesson complete');
});
