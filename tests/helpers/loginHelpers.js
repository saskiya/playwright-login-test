/**
 * Helper function to validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Helper function to validate password requirements
 * @param {string} password - Password to validate
 * @returns {object} - Validation result with isValid and errors array
 */
export function validatePassword(password) {
  const errors = [];

  if (password.length > 25) {
    errors.push('Password must not exceed 25 characters');
  }

  if (password.length === 0) {
    errors.push('Password is required');
  }

  // Only allow _ and - as special characters
  const invalidCharsRegex = /[!@#$%^&*()\-+=\[\]{};':"\\|,.<>\/?]/g;
  const invalidChars = password.match(invalidCharsRegex);
  
  if (invalidChars) {
    const allowedSpecial = ['_', '-'];
    const notAllowed = [...new Set(invalidChars)].filter(
      char => !allowedSpecial.includes(char)
    );
    
    if (notAllowed.length > 0) {
      errors.push(`Invalid characters: ${notAllowed.join(', ')}. Only _ and - are allowed`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Helper function to validate username (email) requirements
 * @param {string} username - Username/email to validate
 * @returns {object} - Validation result with isValid and errors array
 */
export function validateUsername(username) {
  const errors = [];

  if (username.length === 0) {
    errors.push('Username is required');
  }

  if (username.length > 25) {
    errors.push('Username must not exceed 25 characters');
  }

  if (!isValidEmail(username)) {
    errors.push('Username must be a valid email address');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Helper function to perform login action on page
 * @param {Page} page - Playwright page object
 * @param {string} username - Email address
 * @param {string} password - Password
 */
export async function performLogin(page, username, password) {
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
}

/**
 * Helper function to check if login was successful
 * @param {Page} page - Playwright page object
 * @returns {boolean} - True if redirected to dashboard
 */
export async function isLoginSuccessful(page) {
  try {
    await page.waitForURL('http://localhost:3000/dashboard', { timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Helper function to get error message from page
 * @param {Page} page - Playwright page object
 * @returns {string} - Error message text
 */
export async function getErrorMessage(page) {
  const errorElement = page.locator('[role="alert"]');
  return await errorElement.textContent();
}

/**
 * Helper function to clear login form
 * @param {Page} page - Playwright page object
 */
export async function clearLoginForm(page) {
  await page.fill('input[name="username"]', '');
  await page.fill('input[name="password"]', '');
}

/**
 * Helper function to check if form fields are visible
 * @param {Page} page - Playwright page object
 * @returns {boolean} - True if all form fields are visible
 */
export async function isLoginFormVisible(page) {
  const usernameInput = page.locator('input[name="username"]');
  const passwordInput = page.locator('input[name="password"]');
  const submitButton = page.locator('*_
