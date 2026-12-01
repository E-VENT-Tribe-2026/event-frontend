import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function loadDotEnv() {
  const candidates = [
    path.join(process.cwd(), '.env'),
    path.resolve(process.cwd(), '..', '.env'),
  ];
  try {
    candidates.push(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '.env'));
  } catch {
    /* import.meta may be unavailable */
  }
  const file = candidates.find((p) => existsSync(p));
  if (!file) return;
  for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadDotEnv();

export function userEmail(): string {
  return (process.env.E2E_USER_EMAIL || '').trim();
}

export function userPassword(): string {
  return (process.env.E2E_USER_PASSWORD || '').trim();
}

export function hasUserCreds(): boolean {
  return Boolean(userEmail() && userPassword());
}

export function adminEmail(): string {
  return (process.env.E2E_ADMIN_EMAIL || '').trim();
}

export function adminPassword(): string {
  return (process.env.E2E_ADMIN_PASSWORD || '').trim();
}

export function hasAdminCreds(): boolean {
  return Boolean(adminEmail() && adminPassword());
}

export function adminMfaTimeoutMs(): number {
  const raw = Number(process.env.E2E_ADMIN_MFA_TIMEOUT_MS || 180_000);
  return Number.isFinite(raw) && raw > 0 ? raw : 180_000;
}

export function baseURL(): string {
  return process.env.E2E_BASE_URL || 'http://localhost:8081';
}
