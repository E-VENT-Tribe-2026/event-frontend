import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { type Page } from '@playwright/test';

export const AUTH_DIR = path.join(process.cwd(), 'e2e', '.auth');
export const STORAGE_STATE_FILE = path.join(AUTH_DIR, 'user.json');
export const SESSION_FILE = path.join(AUTH_DIR, 'session.json');
export const ADMIN_STORAGE_STATE_FILE = path.join(AUTH_DIR, 'admin.json');
export const ADMIN_SESSION_FILE = path.join(AUTH_DIR, 'admin-session.json');
export const ADMIN_MFA_PROBES_FILE = path.join(AUTH_DIR, 'admin-mfa-probes.json');

export type AdminMfaProbes = {
  sawVerify: boolean;
  linkedApp: boolean;
  wrongCode: boolean;
  bouncedToVerify: boolean;
};

async function readPageSessionStorage(page: Page): Promise<Record<string, string>> {
  return page.evaluate(() => {
    const out: Record<string, string> = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key) out[key] = sessionStorage.getItem(key) ?? '';
    }
    return out;
  });
}

function writeJson(file: string, data: unknown) {
  mkdirSync(AUTH_DIR, { recursive: true });
  writeFileSync(file, JSON.stringify(data), 'utf8');
}

function readJsonObject(file: string): Record<string, string> {
  if (!existsSync(file)) return {};
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export async function saveSessionStorage(page: Page) {
  writeJson(SESSION_FILE, await readPageSessionStorage(page));
}

export async function saveAdminSessionStorage(page: Page) {
  writeJson(ADMIN_SESSION_FILE, await readPageSessionStorage(page));
}

export function readSavedSession(): Record<string, string> {
  return readJsonObject(SESSION_FILE);
}

export function readSavedAdminSession(): Record<string, string> {
  return readJsonObject(ADMIN_SESSION_FILE);
}

export function hasAdminSessionFiles(): boolean {
  return existsSync(ADMIN_STORAGE_STATE_FILE) && existsSync(ADMIN_SESSION_FILE);
}

export function writeAdminMfaProbes(probes: AdminMfaProbes) {
  writeJson(ADMIN_MFA_PROBES_FILE, probes);
}

export function readAdminMfaProbes(): AdminMfaProbes | null {
  if (!existsSync(ADMIN_MFA_PROBES_FILE)) return null;
  try {
    return JSON.parse(readFileSync(ADMIN_MFA_PROBES_FILE, 'utf8')) as AdminMfaProbes;
  } catch {
    return null;
  }
}

export function sessionStorageInitScript() {
  return (data: Record<string, string>) => {
    for (const [key, value] of Object.entries(data)) {
      window.sessionStorage.setItem(key, value);
    }
  };
}
