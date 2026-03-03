/**
 * Test Credentials Configuration
 * These credentials MUST match what the server accepts
 */
export const credentials = {
  // Valid credentials that should succeed
  validUser: {
    username: 'user@example.com',
    password: 'pass_word-123',
  },
  
  // Additional valid users for testing
  validUsers: [
    {
      username: 'user@example.com',
      password: 'pass_word-123',
      role: 'user',
    },
    {
      username: 'admin@example.com',
      password: 'admin_pass-123',
      role: 'admin',
    },
    {
      username: 'test@test.com',
      password: 'test_pass-456',
      role: 'user',
    },
  ],
  
  // Invalid credentials that should fail
  invalidCredentials: [
    {
      username: 'user@example.com',
      password: 'wrongpassword',
      reason: 'wrong password',
    },
    {
      username: 'nonexistent@example.com',
      password: 'pass_word-123',
      reason: 'user does not exist',
    },
  ],
};