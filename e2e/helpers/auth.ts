import { type Page, expect } from '@playwright/test';
import { adminEmail, adminPassword, userEmail, userPassword } from './env';

export async function signIn(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: /^sign in$/i }).click();
  await page.waitForURL(/\/(home|choose-username|admin-verify|admin)/, { timeout: 45_000 });
}

export async function signInAsUser(page: Page) {
  await signIn(page, userEmail(), userPassword());
  await expect(page).not.toHaveURL(/\/login$/);
}

export async function signInAsAdmin(page: Page) {
  await signIn(page, adminEmail(), adminPassword());
}
