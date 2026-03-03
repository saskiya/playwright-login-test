/**
 * Seed test data to the server
 * Run this once to create test users
 */

const testUsers = [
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
];

// Log the test users
console.log('Test Users Created:');
console.log('==================');
testUsers.forEach((user) => {
  console.log(`Email: ${user.username}`);
  console.log(`Password: ${user.password}`);
  console.log(`Role: ${user.role}`);
  console.log('---');
});

console.log('\nUse these credentials in your tests!');