import { test as base } from '@playwright/test';

export const test = base.extend({
  // Fixture for valid user login
  authenticatedPage: async ({ page }, use) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="username"]', 'user@example.com');
    await page.fill('input[name="password"]', 'pass_word-123');
    await page.click('button[type="submit"]');
    await page.waitForURL('http://localhost:3000/dashboard');
    await use(page);
  },

  // Fixture for admin user login
  authenticatedAdminPage: async ({ page }, use) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="username"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'admin_pass-123');
    await page.click('button[type="submit"]');
    await page.waitForURL('http://localhost:3000/dashboard');
    await use(page);
  },

  // Fixture for storing user data
  testUser: {
    username: 'user@example.com',
    password: 'pass_word-123',
    fullName: 'Test User',
  },

  testAdmin: {
    username: 'admin@example.com',
    password: 'admin_pass-123',
    fullName: 'Admin User',
  },
});

export { expect } from '@playwright/test';