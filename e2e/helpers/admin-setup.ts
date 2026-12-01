import { chromium, type Browser, type FullConfig, type Page } from '@playwright/test';
import { adminMfaTimeoutMs, hasAdminCreds } from './env';
import { signInAsAdmin } from './auth';
import {
  ADMIN_STORAGE_STATE_FILE,
  hasAdminSessionFiles,
  readSavedAdminSession,
  saveAdminSessionStorage,
  sessionStorageInitScript,
  writeAdminMfaProbes,
  type AdminMfaProbes,
} from './session';

function isAdminPanelUrl(url: string): boolean {
  return /\/admin(?:\/|\?|$)/.test(url) && !url.includes('/admin-verify');
}

async function panelVisible(page: Page): Promise<boolean> {
  try {
    await page.getByRole('heading', { name: 'Admin Panel' }).waitFor({ timeout: 20_000 });
    return isAdminPanelUrl(page.url());
  } catch {
    return false;
  }
}

async function savedAdminSessionWorks(baseURL: string): Promise<boolean> {
  if (!hasAdminSessionFiles()) return false;
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      storageState: ADMIN_STORAGE_STATE_FILE,
      baseURL,
    });
    const page = await context.newPage();
    await page.addInitScript(sessionStorageInitScript(), readSavedAdminSession());
    await page.goto('/admin');
    return panelVisible(page);
  } catch {
    return false;
  } finally {
    await browser.close();
  }
}

async function persistAdminSession(page: Page) {
  await saveAdminSessionStorage(page);
  await page.context().storageState({ path: ADMIN_STORAGE_STATE_FILE });
}

async function probeVerifyScreen(page: Page): Promise<AdminMfaProbes> {
  const probes: AdminMfaProbes = {
    sawVerify: /admin-verify/.test(page.url()),
    linkedApp: false,
    wrongCode: false,
    bouncedToVerify: false,
  };
  if (!probes.sawVerify) return probes;

  await page.getByPlaceholder('6-digit code').waitFor({ timeout: 20_000 });
  probes.linkedApp = !(await page.getByAltText(/scan this qr code/i).count());

  await page.getByPlaceholder('6-digit code').fill('000000');
  await page.getByRole('button', { name: /verify and continue/i }).click();
  probes.wrongCode = await page
    .getByText(/invalid|incorrect|try again|check your authenticator/i)
    .first()
    .waitFor({ timeout: 10_000 })
    .then(() => true)
    .catch(() => false);

  await page.goto('/profile');
  probes.bouncedToVerify = /admin-verify/.test(page.url());
  if (!probes.bouncedToVerify) {
    await page.goto('/admin-verify');
  }
  return probes;
}

async function headedAdminLogin(baseURL: string): Promise<void> {
  const timeout = adminMfaTimeoutMs();
  const browser: Browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ baseURL });
  try {
    await signInAsAdmin(page);
    const probes = await probeVerifyScreen(page);
    writeAdminMfaProbes(probes);

    // eslint-disable-next-line no-console
    console.log(
      `\nEnter the current 6-digit code from Google Authenticator in the browser, then click Verify and Continue.\nWaiting up to ${Math.round(timeout / 1000)}s…\n`,
    );

    await page.getByPlaceholder('6-digit code').fill('');
    await page.waitForURL((url) => isAdminPanelUrl(url.href), { timeout });
    await page.getByRole('heading', { name: 'Admin Panel' }).waitFor({ timeout: 30_000 });
    await persistAdminSession(page);
  } finally {
    await browser.close();
  }
}

export async function setupAdminSession(config: FullConfig): Promise<void> {
  if (!hasAdminCreds()) {
    // eslint-disable-next-line no-console
    console.warn('E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD are not set. Administrator panel tests will be skipped.');
    return;
  }
  const baseURL = config.projects[0]?.use?.baseURL || 'http://localhost:8081';
  if (await savedAdminSessionWorks(baseURL)) {
    // eslint-disable-next-line no-console
    console.log('Reusing saved administrator session (e2e/.auth/admin).');
    return;
  }
  try {
    await headedAdminLogin(baseURL);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(
      'Administrator session was not saved. Panel tests will be skipped. On the next run, enter the Google Authenticator code in the headed window.',
      error,
    );
  }
}
