import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import testUsers from './data/testUsers.json';

test.describe('Login Page - Valid Users', () => {
  testUsers.validUsers.forEach((user) => {
    test(`should login with ${user.description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      
      console.log(`\nTesting login with: ${user.username}`);
      
      await loginPage.login(user.username, user.password);
      
      // Wait a bit for navigation
      await page.waitForTimeout(2000);
      
      // Check current URL
      const currentUrl = page.url();
      console.log(`Current URL after login: ${currentUrl}`);
      
      const isSuccess = await loginPage.isLoginSuccessful();
      
      // Better error message
      expect(isSuccess).toBe(true);
    });
  });
});

test.describe('Login Page - Invalid Users', () => {
  testUsers.invalidUsers.forEach((user) => {
    test(`should show error for ${user.description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      
      console.log(`\nTesting invalid login: ${user.username}`);
      
      await loginPage.login(user.username, user.password);
      
      // Wait for error to appear
      await page.waitForTimeout(1000);
      
      const hasError = await loginPage.isErrorVisible();
      
      expect(hasError).toBe(true);
    });
  });
});