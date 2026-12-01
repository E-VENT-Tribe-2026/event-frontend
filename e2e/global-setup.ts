import { chromium, type FullConfig } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { hasUserCreds } from './helpers/env';
import { signInAsUser } from './helpers/auth';
import { AUTH_DIR, STORAGE_STATE_FILE, saveSessionStorage } from './helpers/session';
import { setupAdminSession } from './helpers/admin-setup';

export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0]?.use?.baseURL || 'http://localhost:8081';
  mkdirSync(AUTH_DIR, { recursive: true });

  if (hasUserCreds()) {
    const browser = await chromium.launch();
    const page = await browser.newPage({ baseURL });
    await signInAsUser(page);
    await saveSessionStorage(page);
    await page.context().storageState({ path: STORAGE_STATE_FILE });
    await browser.close();
  } else {
    console.warn('E2E_USER_EMAIL / E2E_USER_PASSWORD are not set. Authenticated plan tests will be skipped.');
  }

  await setupAdminSession(config);
}
