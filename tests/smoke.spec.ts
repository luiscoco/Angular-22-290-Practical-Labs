import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
mkdirSync('docs/screenshots', { recursive: true });
const status = JSON.parse(readFileSync('implementation-status.json', 'utf8')) as {
  implemented: number[];
};
for (const number of status.implemented) {
  test(`prompt ${String(number).padStart(3, '0')} opens without Angular runtime errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && /NG\d{3,}|ERROR Error/.test(message.text()))
        errors.push(message.text());
    });
    await page.goto('/prompt-' + String(number).padStart(3, '0'));
    await expect(page.locator('main h2').first()).toBeVisible();
    await expect(page.locator('main')).toContainText(/\S/);
    if (await page.locator('main iframe').count())
      await expect(page.frameLocator('main iframe').locator('h2').first()).toBeVisible();
    await page.locator('main').screenshot({
      path: 'docs/screenshots/prompt-' + String(number).padStart(3, '0') + '.png',
      animations: 'disabled',
    });
    expect(errors).toEqual([]);
  });
}
