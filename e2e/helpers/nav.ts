import { type Page, expect, test } from '@playwright/test';

export async function openHome(page: Page) {
  await page.goto('/home');
  await page.waitForLoadState('domcontentloaded');
  await expect(page).not.toHaveURL(/\/login/);
}

export async function openFirstEvent(page: Page) {
  await openHome(page);
  const eventLink = page.locator('a[href*="/event/"]').first();
  const details = page.getByRole('button', { name: /view details|joined/i }).first();
  if (await eventLink.count()) {
    await eventLink.click();
  } else if (await details.count()) {
    await details.click();
  } else {
    test.info().annotations.push({ type: 'note', description: 'No events on Home for this account.' });
    test.skip(true, 'No events on Home to open.');
  }
  await page.waitForURL(/\/event\//, { timeout: 20_000 });
}

export async function openMap(page: Page) {
  await page.goto('/map');
  await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 25_000 });
}

export async function assertNoScriptExecution(page: Page) {
  const hijacked = await page.evaluate(() => Boolean((window as Window & { __e2eXss?: boolean }).__e2eXss));
  expect(hijacked).toBeFalsy();
  await expect(page.locator('script[src*="evil"]')).toHaveCount(0);
}
