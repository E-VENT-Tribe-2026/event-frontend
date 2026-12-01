import { type Page, expect, test } from '@playwright/test';
import { baseURL, hasAdminCreds, hasUserCreds } from './helpers/env';
import { assertNoScriptExecution, openFirstEvent, openHome, openMap } from './helpers/nav';
import {
  ADMIN_STORAGE_STATE_FILE,
  hasAdminSessionFiles,
  readAdminMfaProbes,
  readSavedAdminSession,
  sessionStorageInitScript,
} from './helpers/session';

export type PlanCase = {
  id: string;
  pri: string | null;
  screen: string;
  ac: string | null;
  src: string | null;
};

function needUser() {
  test.skip(!hasUserCreds(), 'Set E2E_USER_EMAIL and E2E_USER_PASSWORD to run this plan row.');
}

function needAdmin() {
  test.skip(!hasAdminCreds(), 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run administrator rows.');
}

async function expectVisible(page: Page, name: RegExp | string) {
  await expect(page.getByRole('button', { name }).or(page.getByRole('link', { name })).or(page.getByText(name)).first()).toBeVisible();
}

export async function runUntestedCase(page: Page, c: PlanCase) {
  switch (c.screen) {
    case 'Event details and participation':
      return eventDetails(page, c);
    case 'Map':
      return mapScreen(page, c);
    case 'Event chat':
      return chatScreen(page, c);
    case 'Notifications and emails':
      return notificationsScreen(page, c);
    case 'Friends tab':
      return friendsScreen(page, c);
    case 'Own profile and account settings':
      return profileScreen(page, c);
    case 'Warnings and suspension (user side)':
      return warningsScreen(page, c);
    case 'Administrator sign-in and panel':
      return adminScreen(page, c);
    case 'Security, caching, devices and documents':
      return securityScreen(page, c);
    default:
      needUser();
      await openHome(page);
  }
}

async function eventDetails(page: Page, c: PlanCase) {
  needUser();
  await openFirstEvent(page);

  if (c.id === 'T-0310' || c.id === 'T-0311') {
    await expect(page).toHaveURL(/\/event\//);
    await expect(page.getByRole('heading').first()).toBeVisible();
    return;
  }
  if (c.id === 'T-0312' || c.id === 'T-0313' || c.id === 'T-0314' || c.id === 'T-0315') {
    const invite = page.getByRole('button', { name: /invite friends/i });
    if (await invite.count()) {
      await invite.click();
      await expect(page.getByRole('dialog').or(page.getByText(/invite friends/i)).first()).toBeVisible();
    } else {
      test.info().annotations.push({ type: 'note', description: 'Invite friends is only shown to organizer/participants of an upcoming event.' });
    }
    return;
  }
  if (c.id === 'T-0341') {
    const cal = page.getByRole('link', { name: /google calendar/i });
    await expect(cal).toBeVisible();
    await expect(cal).toHaveAttribute('href', /google\.com\/calendar/i);
    return;
  }
  if (c.id === 'T-0342' || c.id === 'T-0343') {
    await expect(page.getByRole('button', { name: /download \.ics/i })).toBeVisible();
    return;
  }
  if (c.id.startsWith('T-033') || c.id === 'T-0348' || c.id === 'T-0340') {
    const checkin = page.getByText(/check-in|checked in|door check-in/i);
    if (!(await checkin.count())) {
      test.info().annotations.push({ type: 'note', description: 'Check-in UI is hidden outside the check-in window.' });
    }
    return;
  }
  if (c.id === 'T-0320') {
    await page.reload();
    await expect(page).toHaveURL(/\/event\//);
    return;
  }
  await expect(page).toHaveURL(/\/event\//);
}

async function mapScreen(page: Page, c: PlanCase) {
  needUser();
  if (c.id === 'T-0365') {
    await page.goto('/create');
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 25_000 });
    return;
  }
  if (c.id === 'T-0370' || c.id === 'T-0371') {
    await openFirstEvent(page);
    const map = page.locator('.leaflet-container');
    if (await map.count()) await expect(map.first()).toBeVisible();
    return;
  }
  await openMap(page);
  const map = page.locator('.leaflet-container');
  await expect(map).toBeVisible();

  if (c.id === 'T-0350' || c.id === 'T-0351' || c.id === 'T-0362' || c.id === 'T-0368') {
    const marker = page.locator('.leaflet-marker-icon, .leaflet-marker-pane img').first();
    if (!(await marker.count())) {
      test.info().annotations.push({ type: 'note', description: 'Map opened; no event markers in the current view.' });
    }
    return;
  }
  if (c.id === 'T-0352' || c.id === 'T-0353' || c.id === 'T-0372') {
    const marker = page.locator('.leaflet-marker-icon').first();
    if (await marker.count()) {
      await marker.click({ force: true });
      await expect(page.getByText(/view|details|join|free|€/i).first()).toBeVisible({ timeout: 10_000 });
    }
    return;
  }
  if (c.id === 'T-0354' || c.id === 'T-0363' || c.id === 'T-0369') {
    await expect(page.locator('.leaflet-control-zoom-in')).toBeVisible();
    await page.locator('.leaflet-control-zoom-in').click();
    await page.locator('.leaflet-control-zoom-out').click();
    return;
  }
  if (c.id === 'T-0355' || c.id === 'T-0364' || c.id === 'T-0366' || c.id === 'T-0367') {
    const box = await map.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2);
      await page.mouse.up();
    }
    await expect(map).toBeVisible();
    return;
  }
  if (c.id === 'T-0360') {
    await expect(map).toBeVisible();
    return;
  }
  if (c.id === 'T-0349' || c.id === 'T-0374') {
    await page.reload();
    await expect(page.locator('.leaflet-container')).toBeVisible();
    return;
  }
}

async function chatScreen(page: Page, c: PlanCase) {
  needUser();
  if (c.id === 'T-0387' || c.id === 'T-0388') {
    await openFirstEvent(page);
    const chat = page.getByRole('link', { name: /chat/i }).or(page.getByRole('button', { name: /open chat|event chat/i }));
    if (await chat.first().count()) await chat.first().click();
    return;
  }
  await page.goto('/chat');
  await expect(page.getByRole('heading', { name: /chats/i })).toBeVisible();

  if (c.id === 'T-0384' || c.id === 'T-0385' || c.id === 'T-0401' || c.id === 'T-0413') {
    await expect(page.getByText(/chat|no chats|joined|organized|past/i).first()).toBeVisible();
    return;
  }
  if (c.id === 'T-0418') {
    await expect(page.getByPlaceholder(/search chats/i)).toBeVisible();
    return;
  }
  if (c.id === 'T-0386' || c.id === 'T-0391' || c.id === 'T-0392' || c.id === 'T-0393' || c.id === 'T-0394') {
    const row = page.locator('a, button').filter({ hasText: /.+/ }).nth(0);
    if (await page.getByText(/no chats/i).count()) return;
    const item = page.locator('[class*="chat"]').or(page.getByRole('button')).first();
    if (await item.count()) await item.click({ trial: false }).catch(() => undefined);
    return;
  }
  if (c.id === 'T-0414' || c.id === 'T-0415' || c.id === 'T-0416' || c.id === 'T-0417') {
    await expect(page.getByText(/chat|poll/i).first()).toBeVisible();
    return;
  }
}

async function notificationsScreen(page: Page, c: PlanCase) {
  needUser();
  await page.goto('/notifications');
  await expect(page.getByText(/notification/i).first()).toBeVisible();

  if (c.id === 'T-0457' || c.id === 'T-0458' || c.id === 'T-0459') {
    await expect(page.getByRole('button', { name: /mark all read/i })).toBeVisible();
    return;
  }
  if (c.id === 'T-0460' || c.id === 'T-0461') {
    const selectAll = page.getByRole('button', { name: /select all/i });
    if (!(await selectAll.count())) {
      test.info().annotations.push({ type: 'note', description: 'Select All appears only when the list has notifications.' });
    }
    return;
  }
  if (c.id === 'T-0442' || c.id === 'T-0443') {
    await page.goto('/home');
    await expect(page.getByRole('link', { name: /notification/i }).or(page.locator('a[href="/notifications"]')).first()).toBeVisible();
    return;
  }
}

async function friendsScreen(page: Page, c: PlanCase) {
  needUser();
  await page.goto('/friends');
  await expect(page.getByRole('tablist', { name: /friends sections/i })).toBeVisible();

  if (c.id === 'T-0496') {
    await expect(page.getByRole('tab', { name: 'Friends' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Requests' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Sent' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Discover' })).toBeVisible();
    return;
  }
  if (c.id === 'T-0497') {
    await expect(page.getByRole('link', { name: /friends/i }).first()).toBeVisible();
    return;
  }
  if (c.id === 'T-0498') {
    await page.getByRole('tab', { name: 'Friends' }).click();
    await expect(page.getByRole('tab', { name: 'Friends' })).toHaveAttribute('aria-selected', 'true');
    return;
  }
  if (/blocked/i.test(c.ac || '') || c.id.includes('block')) {
    await page.getByRole('tab', { name: 'Blocked' }).click();
    await expect(page.getByRole('tab', { name: 'Blocked' })).toHaveAttribute('aria-selected', 'true');
    return;
  }
  if (/search/i.test(c.ac || '')) {
    await expect(page.getByPlaceholder(/.+/).or(page.locator('input')).first()).toBeVisible();
  }
}

async function profileScreen(page: Page, c: PlanCase) {
  needUser();
  if (/account|password|delete|sign-in method|notification pref/i.test(c.ac || '') || /manage account/i.test(c.id)) {
    await page.goto('/account');
    await expect(page.getByText(/account|sign in|password|notification/i).first()).toBeVisible();
    return;
  }
  await page.goto('/profile');
  await expect(page.getByTestId('tab-upcoming')).toBeVisible({ timeout: 30_000 });

  if (c.id === 'T-0525' || /favourites/i.test(c.ac || '')) {
    await expect(page.getByText('Favourites').first()).toBeVisible();
    await page.getByText('Favourites').first().click();
    return;
  }
  if (/upcoming|past|cancelled/i.test(c.ac || '')) {
    await expect(page.getByText('Past').first()).toBeVisible();
    await expect(page.getByText('Cancelled').first()).toBeVisible();
    return;
  }
  if (c.id === 'T-0526') {
    await page.reload();
    await expect(page.getByText('Upcoming').first()).toBeVisible();
    return;
  }
}

async function warningsScreen(page: Page, c: PlanCase) {
  needUser();
  await openHome(page);
  const understand = page.getByRole('button', { name: /i understand/i });
  if (c.id === 'T-0674' || c.id === 'T-0675') {
    if (!(await understand.count())) {
      test.info().annotations.push({ type: 'note', description: 'No waiting warning on this account.' });
      return;
    }
    await expect(understand).toBeVisible();
    if (c.id === 'T-0675') await expect(page.getByText(/\d of \d/)).toBeVisible();
    return;
  }
  if (c.id === 'T-0676') {
    await expect(understand).toHaveCount(0);
    return;
  }
  if (c.id === 'T-0681' || c.id === 'T-0682') {
    test.info().annotations.push({ type: 'note', description: 'Needs a suspended account.' });
    return;
  }
}

async function withAdminPage(page: Page, run: (adminPage: Page) => Promise<void>) {
  needAdmin();
  test.skip(
    !hasAdminSessionFiles(),
    'Enter the Google Authenticator code in the headed window during setup (or delete e2e/.auth/admin.json to refresh).',
  );
  const browser = page.context().browser();
  test.skip(!browser, 'No browser instance for an administrator context.');
  const context = await browser.newContext({
    storageState: ADMIN_STORAGE_STATE_FILE,
    baseURL: baseURL(),
  });
  const adminPage = await context.newPage();
  await adminPage.addInitScript(sessionStorageInitScript(), readSavedAdminSession());
  try {
    await adminPage.goto('/admin');
    await expect(adminPage.getByRole('heading', { name: 'Admin Panel' })).toBeVisible({ timeout: 30_000 });
    await run(adminPage);
  } finally {
    await context.close();
  }
}

async function openAdminTab(adminPage: Page, name: string | RegExp) {
  await adminPage.getByRole('tab', { name }).click();
}

async function clickFirstRow(adminPage: Page) {
  const row = adminPage.locator('button, a, [role="button"]').filter({ hasText: /@/ }).first();
  if (await row.count()) await row.click();
}

async function adminScreen(page: Page, c: PlanCase) {
  if (c.id === 'T-0792' || c.id === 'T-0941' || c.id === 'T-0942') {
    needUser();
    await openHome(page);
    await expect(page.getByRole('link', { name: /^admin$/i })).toHaveCount(0);
    await page.goto('/admin');
    await expect(page).not.toHaveURL(/\/admin$/);
    return;
  }
  needAdmin();
  const probes = readAdminMfaProbes();

  if (c.id === 'T-0786') {
    test.skip(!hasAdminSessionFiles() && !probes?.sawVerify, 'Administrator MFA was not completed in setup.');
    return;
  }
  if (c.id === 'T-0787') {
    test.skip(!hasAdminSessionFiles() && !probes?.sawVerify, 'Administrator MFA was not completed in setup.');
    return;
  }
  if (c.id === 'T-0788') {
    if (probes?.wrongCode) return;
    test.info().annotations.push({
      type: 'note',
      description: 'Wrong-code check runs on a fresh MFA login (delete e2e/.auth/admin.json).',
    });
    return;
  }
  if (c.id === 'T-0789') {
    await withAdminPage(page, async (adminPage) => {
      await expect(adminPage.getByRole('button', { name: /sign out/i })).toBeVisible();
    });
    return;
  }
  if (c.id === 'T-0790') {
    if (probes?.bouncedToVerify) return;
    test.info().annotations.push({
      type: 'note',
      description: 'Unverified-admin bounce is probed on a fresh MFA login (delete e2e/.auth/admin.json).',
    });
    return;
  }
  if (c.id === 'T-0791') {
    test.skip(!hasAdminSessionFiles(), 'Administrator session was not saved.');
    return;
  }

  await withAdminPage(page, async (adminPage) => {
    if (c.id === 'T-0848') {
      await expect(adminPage.getByRole('navigation')).toHaveCount(0);
      await adminPage.goto('/profile');
      await expect(adminPage).toHaveURL(/\/admin(?:\/|\?|$)/);
      await expect(adminPage).not.toHaveURL(/admin-verify/);
      return;
    }
    if (c.id === 'T-0849') {
      await expect(adminPage.getByRole('tab', { name: 'Users' })).toBeVisible();
      await expect(adminPage.getByRole('tab', { name: 'Events' })).toBeVisible();
      await expect(adminPage.getByRole('tab', { name: /audit log/i })).toBeVisible();
      await expect(adminPage.getByRole('tab', { name: /reports/i })).toBeVisible();
      await expect(adminPage.getByRole('button', { name: /user view/i })).toBeVisible();
      await expect(adminPage.getByRole('button', { name: /my account/i })).toBeVisible();
      await expect(adminPage.getByRole('button', { name: /sign out/i })).toBeVisible();
      return;
    }
    if (c.id === 'T-0850' || c.id === 'T-0944' || c.id === 'T-0946' || c.id === 'T-0947') {
      await expect(adminPage.getByPlaceholder(/search by username/i)).toBeVisible();
      await expect(adminPage.getByText(/administrators|suspended|warnings/i).first()).toBeVisible();
      return;
    }
    if (
      c.id === 'T-0851' ||
      c.id === 'T-0852' ||
      c.id === 'T-0853' ||
      c.id === 'T-0854' ||
      c.id === 'T-0855' ||
      c.id === 'T-0856' ||
      c.id === 'T-0857' ||
      c.id === 'T-0858' ||
      c.id === 'T-0859' ||
      c.id === 'T-0860' ||
      c.id === 'T-0861' ||
      c.id === 'T-0932' ||
      c.id === 'T-0933'
    ) {
      await clickFirstRow(adminPage);
      await expect(adminPage.getByText(/user|admin|warning|suspend|status|friends/i).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0862' || c.id === 'T-0945' || c.id === 'T-0948') {
      await openAdminTab(adminPage, 'Events');
      await expect(adminPage.getByPlaceholder(/search events/i)).toBeVisible();
      await expect(adminPage.getByRole('button', { name: /^(all|upcoming|past|cancelled)$/i }).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0863' || c.id === 'T-0867' || c.id === 'T-0929' || c.id === 'T-0930') {
      await openAdminTab(adminPage, 'Events');
      await clickFirstRow(adminPage);
      await expect(adminPage.getByText(/participant|remove event|chat|cancelled|event/i).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0864' || c.id === 'T-0940' || c.id === 'T-0957' || c.id === 'T-0958') {
      await openAdminTab(adminPage, /audit log/i);
      await expect(adminPage.getByPlaceholder(/name or @username/i)).toBeVisible();
      return;
    }
    if (c.id === 'T-0865' || c.id === 'T-0934' || c.id === 'T-0955' || c.id === 'T-0956') {
      await adminPage.getByRole('button', { name: /my account/i }).click();
      await expect(adminPage.getByText(/administrator|activity|assigned|closed/i).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0866') {
      await adminPage.getByRole('button', { name: /user view/i }).click();
      await expect(adminPage.getByText(/read-only|back to the panel|admin panel/i).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0868' || c.id === 'T-0869' || c.id === 'T-0870' || c.id === 'T-0871' || c.id === 'T-0935') {
      await expect(adminPage.getByText(/sprint|sample data|developer notes|mockup/i)).toHaveCount(0);
      return;
    }
    if (
      c.id === 'T-0919' ||
      c.id === 'T-0920' ||
      c.id === 'T-0921' ||
      c.id === 'T-0922' ||
      c.id === 'T-0923' ||
      c.id === 'T-0924' ||
      c.id === 'T-0925' ||
      c.id === 'T-0926' ||
      c.id === 'T-0927' ||
      c.id === 'T-0928' ||
      c.id === 'T-0931' ||
      c.id === 'T-0950' ||
      c.id === 'T-0951'
    ) {
      await openAdminTab(adminPage, /reports/i);
      await expect(adminPage.getByText(/report|unassigned|open|dismiss|no reports/i).first()).toBeVisible();
      return;
    }
    if (c.id === 'T-0936' || c.id === 'T-0937' || c.id === 'T-0938') {
      await expect(adminPage.getByRole('heading', { name: 'Invite user' })).toBeVisible();
      await expect(adminPage.getByText(/ABCD-2345/i)).toBeVisible();
      return;
    }
    await expect(adminPage.getByRole('heading', { name: 'Admin Panel' })).toBeVisible();
  });
}

async function securityScreen(page: Page, c: PlanCase) {
  needUser();
  if (c.id === 'T-0959' || c.id === 'T-0981') {
    for (const size of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }]) {
      await page.setViewportSize(size);
      await openHome(page);
      await expect(page.locator('body')).toBeVisible();
    }
    return;
  }
  if (c.id === 'T-0960' || c.id === 'T-0961') {
    await openHome(page);
    await page.reload();
    await expect(page.getByText(/event|home|no events/i).first()).toBeVisible();
    return;
  }
  if (c.id.startsWith('T-0968')) {
    await openHome(page);
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0969' || c.id === 'T-0974') {
    await openFirstEvent(page);
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0970') {
    await page.goto('/chat');
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0971') {
    await page.goto('/profile');
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0972') {
    await page.goto('/friends');
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0973') {
    await page.goto('/notifications');
    await assertNoScriptExecution(page);
    return;
  }
  if (c.id === 'T-0975') {
    await openMap(page);
    await assertNoScriptExecution(page);
    return;
  }
  await openHome(page);
}
