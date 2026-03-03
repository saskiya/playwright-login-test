/**
 * LoginPage - Page Object Model for the login page
 * Encapsulates all interactions with the login page
 */
export class LoginPage {
  constructor(page) {
    this.page = page;

    // Define selectors for all interactive elements
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorAlert = page.locator('[role="alert"]');
    this.successMessage = page.locator('[role="status"]');
    this.rememberMeCheckbox = page.locator('input[name="rememberMe"]');
    this.forgotPasswordLink = page.locator('a:has-text("Forgot Password")');
    this.signUpLink = page.locator('a:has-text("Sign Up")');
  }

  /**
   * Navigate to the login page
   */
  async goto() {
    await this.page.goto('http://localhost:3000/login');
  }

  /**
   * Fill in the username field
   * @param {string} username - Email address
   */
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill in the password field
   * @param {string} password - Password
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton() {
    await this.loginButton.click();
  }

  /**
   * Perform complete login action
   * @param {string} username - Email address
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Get error message displayed on page
   * @returns {string} - Error message text
   */
  async getErrorMessage() {
    await this.errorAlert.waitFor({ state: 'visible' });
    return await this.errorAlert.textContent();
  }

  /**
   * Check if error message is visible
   * @returns {boolean} - True if error is visible
   */
  async isErrorVisible() {
    try {
      await this.errorAlert.waitFor({ state: 'visible', timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get success message displayed on page
   * @returns {string} - Success message text
   */
  async getSuccessMessage() {
    await this.successMessage.waitFor({ state: 'visible' });
    return await this.successMessage.textContent();
  }

  /**
   * Check if login was successful by verifying redirect
   * @returns {boolean} - True if redirected to dashboard
   */
  async isLoginSuccessful() {
    try {
      await this.page.waitForURL('http://localhost:3000/dashboard', { 
        timeout: 5000 
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if username input is visible
   * @returns {boolean}
   */
  async isUsernameInputVisible() {
    return await this.usernameInput.isVisible();
  }

  /**
   * Check if password input is visible
   * @returns {boolean}
   */
  async isPasswordInputVisible() {
    return await this.passwordInput.isVisible();
  }

  /**
   * Check if login button is visible
   * @returns {boolean}
   */
  async isLoginButtonVisible() {
    return await this.loginButton.isVisible();
  }

  /**
   * Check if entire form is visible
   * @returns {boolean}
   */
  async isFormVisible() {
    return (
      (await this.isUsernameInputVisible()) &&
      (await this.isPasswordInputVisible()) &&
      (await this.isLoginButtonVisible())
    );
  }

  /**
   * Get current value of username field
   * @returns {string}
   */
  async getUsernameValue() {
    return await this.usernameInput.inputValue();
  }

  /**
   * Get current value of password field
   * @returns {string}
   */
  async getPasswordValue() {
    return await this.passwordInput.inputValue();
  }

  /**
   * Clear username field
   */
  async clearUsername() {
    await this.usernameInput.clear();
  }

  /**
   * Clear password field
   */
  async clearPassword() {
    await this.passwordInput.clear();
  }

  /**
   * Clear all form fields
   */
  async clearForm() {
    await this.clearUsername();
    await this.clearPassword();
  }

  /**
   * Check if login button is enabled
   * @returns {boolean}
   */
  async isLoginButtonEnabled() {
    return await this.loginButton.isEnabled();
  }

  /**
   * Check if login button is disabled
   * @returns {boolean}
   */
  async isLoginButtonDisabled() {
    return !(await this.isLoginButtonEnabled());
  }

  /**
   * Toggle remember me checkbox
   */
  async toggleRememberMe() {
    await this.rememberMeCheckbox.click();
  }

  /**
   * Check if remember me checkbox is checked
   * @returns {boolean}
   */
  async isRememberMeChecked() {
    return await this.rememberMeCheckbox.isChecked();
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  /**
   * Click sign up link
   */
  async clickSignUp() {
    await this.signUpLink.click();
  }

  /**
   * Get placeholder text for username input
   * @returns {string}
   */
  async getUsernamePlaceholder() {
    return await this.usernameInput.getAttribute('placeholder');
  }

  /**
   * Get placeholder text for password input
   * @returns {string}
   */
  async getPasswordPlaceholder() {
    return await this.passwordInput.getAttribute('placeholder');
  }

  /**
   * Perform login and wait for navigation
   * @param {string} username - Email address
   * @param {string} password - Password
   * @param {string} expectedUrl - URL to wait for after login
   */
  async loginAndWait(username, password, expectedUrl = '/dashboard') {
    await this.login(username, password);
    await this.page.waitForURL(`http://localhost:3000${expectedUrl}`);
  }

  /**
   * Get all visible error messages
   * @returns {Promise<string[]>}
   */
  async getAllErrorMessages() {
    const errors = await this.page.locator('[role="alert"]').allTextContents();
    return errors;
  }

  /**
   * Check if specific text appears in error message
   * @param {string} text - Text to search for
   * @returns {boolean}
   */
  async errorContainsText(text) {
    const error = await this.getErrorMessage();
    return error.includes(text);
  }
}