import { chromium } from '@playwright/test';
async function ensure(url, module) {
  try {
    await fetch(url);
  } catch {
    await import(module);
  }
}
await ensure('http://localhost:4400', './secure-server.mjs');
await ensure('http://localhost:4300/api/health', './api.mjs');
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
page.on('console', (message) => {
  if (['error', 'warning'].includes(message.type()))
    console.log(message.type() + ': ' + message.text());
});
page.on('pageerror', (error) => console.log('Page error: ' + error.message));
await page.goto('http://localhost:4400/prompt-225');
await page.waitForTimeout(10000);
console.log('PAGE', await page.locator('main').innerText());
console.log(
  'WORKERS',
  await page.evaluate(async () =>
    (await navigator.serviceWorker.getRegistrations()).map((registration) => ({
      active: registration.active?.state,
      installing: registration.installing?.state,
      waiting: registration.waiting?.state,
      script: registration.active?.scriptURL,
    })),
  ),
);
await browser.close();
process.exit(0);
