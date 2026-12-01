import { test as base } from '@playwright/test';
import { readSavedSession, sessionStorageInitScript } from './helpers/session';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(sessionStorageInitScript(), readSavedSession());
    await use(page);
  },
});

export { expect } from '@playwright/test';
