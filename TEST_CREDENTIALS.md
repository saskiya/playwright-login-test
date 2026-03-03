# Test Login Credentials

This document contains all valid test credentials for the login page.

## Valid Test Users

### Standard User
- **Email:** user@example.com
- **Password:** pass_word-123
- **Role:** user

### Admin User
- **Email:** admin@example.com
- **Password:** admin_pass-123
- **Role:** admin

### Test User
- **Email:** test@test.com
- **Password:** test_pass-456
- **Role:** user

## Invalid Test Cases

### Case 1: Wrong Password
- **Email:** user@example.com
- **Password:** wrongpassword
- **Expected:** Error message "Invalid credentials"

### Case 2: Password Too Long
- **Email:** user@example.com
- **Password:** pass_word-123-extra-chars
- **Expected:** Error message "Password must not exceed 25 characters"

### Case 3: Invalid Special Characters
- **Email:** user@example.com
- **Password:** pass@word
- **Expected:** Error message "Password can only contain alphanumeric characters, _ and -"

## Usage in Tests

```javascript
import { credentials } from './config/credentials.js';

// Use valid credentials
await loginPage.login(
  credentials.validUser.username,
  credentials.validUser.password
);

// Test with invalid credentials
credentials.invalidCredentials.forEach(({ username, password, reason }) => {
  test(`should show error for ${reason}`, async ({ page }) => {
    await loginPage.login(username, password);
    const hasError = await loginPage.isErrorVisible();
    expect(hasError).toBe(true);
  });
});