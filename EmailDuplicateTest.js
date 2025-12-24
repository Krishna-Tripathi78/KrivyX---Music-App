// Email Duplicate Checking Test
// This file demonstrates how the email duplicate checking works

import AuthService from './src/services/AuthService';

const testEmailDuplicateChecking = async () => {
  console.log('=== Email Duplicate Checking Test ===');
  
  // Clear all data first
  await AuthService.resetAll();
  console.log('1. Cleared all data');
  
  // Test 1: Check if email exists when no emails are registered
  const email1 = 'test@example.com';
  const exists1 = await AuthService.isEmailRegistered(email1);
  console.log(`2. Email ${email1} exists: ${exists1}`); // Should be false
  
  // Test 2: Register a user with email
  const userData1 = { email: email1, name: 'Test User 1' };
  await AuthService.saveAuth(userData1);
  console.log(`3. Registered user with email: ${email1}`);
  
  // Test 3: Check if the same email exists now
  const exists2 = await AuthService.isEmailRegistered(email1);
  console.log(`4. Email ${email1} exists now: ${exists2}`); // Should be true
  
  // Test 4: Try to register with same email (case insensitive)
  const email2 = 'TEST@EXAMPLE.COM';
  const exists3 = await AuthService.isEmailRegistered(email2);
  console.log(`5. Email ${email2} (uppercase) exists: ${exists3}`); // Should be true
  
  // Test 5: Register another user with different email
  const email3 = 'user2@example.com';
  const userData2 = { email: email3, name: 'Test User 2' };
  await AuthService.saveAuth(userData2);
  console.log(`6. Registered user with email: ${email3}`);
  
  // Test 6: Check all registered emails
  const allEmails = await AuthService.getRegisteredEmails();
  console.log(`7. All registered emails: ${JSON.stringify(allEmails)}`);
  
  // Test 7: Try to register with new email
  const email4 = 'newuser@example.com';
  const exists4 = await AuthService.isEmailRegistered(email4);
  console.log(`8. Email ${email4} exists: ${exists4}`); // Should be false
  
  console.log('=== Test Complete ===');
};

// Usage in your app:
// 1. When user types email in signup form, call AuthService.isEmailRegistered(email)
// 2. If it returns true, show error message "This email is already registered"
// 3. If it returns false, allow user to continue with registration
// 4. When user successfully registers, AuthService.saveAuth() will automatically add email to registered list

export default testEmailDuplicateChecking;