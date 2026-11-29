import { test, expect } from '@playwright/test';

test('dynamic notice creation replaces the owned child', async ({ page }) => {
  await page.goto('/prompt-026');
  await page.getByRole('button', { name: 'Create notice' }).click();
  await page.getByRole('button', { name: 'Create notice' }).click();
  await expect(page.locator('dynamic-notice')).toHaveCount(1);
  await expect(page.locator('dynamic-notice')).toContainText('Dynamic notice 2');
  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  await expect(page.locator('dynamic-notice')).toHaveCount(0);
});

test('model writes propagate from child and parent', async ({ page }) => {
  await page.goto('/prompt-034');
  await page.getByRole('button', { name: 'Child: 1' }).click();
  await expect(page.locator('main')).toContainText('Parent value: 2');
  await page.getByRole('button', { name: 'Set from parent' }).click();
  await expect(page.getByRole('button', { name: 'Child: 10' })).toBeVisible();
});

test('toSignal renders a real classroom HTTP response', async ({ page }) => {
  await page.goto('/prompt-058');
  await expect(page.locator('main')).toContainText('Angular');
  await expect(page.locator('main')).toContainText('Routing');
});

test('resource state recovers from a controlled loader failure', async ({ page }) => {
  await page.goto('/prompt-064');
  await page.getByRole('button', { name: 'Failure', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('controlled load failed');
  await page.getByRole('button', { name: 'Success', exact: true }).click();
  await expect(page.locator('main')).toContainText('Ready');
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('route guard denies then permits the protected child', async ({ page }) => {
  await page.goto('/prompt-098');
  await page.getByRole('link', { name: 'Open protected course' }).click();
  await expect(page).toHaveURL(/denied=true/);
  await expect(page.getByRole('heading', { name: 'Protected course view' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Signed in: false' }).click();
  await page.getByRole('link', { name: 'Open protected course' }).click();
  await expect(page.getByRole('heading', { name: 'Protected course view' })).toBeVisible();
});
