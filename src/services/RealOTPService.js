import { getAuth, signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';
import { auth } from './firebase.config';

export class RealOTPService {
  static confirmationResult = null;
  static recaptchaVerifier = null;

  // Initialize reCAPTCHA (for web)
  static initRecaptcha() {
    if (!this.recaptchaVerifier) {
      this.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: (response) => {
          console.log('reCAPTCHA solved');
        },
        'expired-callback': () => {
          console.log('reCAPTCHA expired');
        }
      });
    }
    return this.recaptchaVerifier;
  }

  // Send OTP to phone number
  static async sendOTP(phoneNumber) {
    try {
      console.log('RealOTPService: Sending OTP to', phoneNumber);
      
      // Format phone number with country code
      const formattedNumber = phoneNumber.startsWith('+91') 
        ? phoneNumber 
        : `+91${phoneNumber}`;
      
      console.log('RealOTPService: Formatted number:', formattedNumber);
      
      // Check if auth is available
      if (!auth) {
        throw new Error('Firebase Auth not initialized');
      }
      
      // For development - skip reCAPTCHA and use mock
      console.log('Mock OTP: Using SimpleOTPService instead');
      throw new Error('Use SimpleOTPService for development');
      
      this.confirmationResult = confirmation;
      
      console.log('RealOTPService: OTP sent successfully');
      
      return {
        success: true,
        message: `OTP sent to ${formattedNumber}`,
        confirmationResult: confirmation
      };
      
    } catch (error) {
      console.error('RealOTPService: Error sending OTP:', error);
      
      let errorMessage = 'Failed to send OTP. Please try again.';
      
      if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number format.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many requests. Please try again later.';
      } else if (error.code === 'auth/quota-exceeded') {
        errorMessage = 'SMS quota exceeded. Please try again tomorrow.';
      } else if (error.code === 'auth/captcha-check-failed') {
        errorMessage = 'reCAPTCHA verification failed. Please try again.';
      }
      
      return {
        success: false,
        error: errorMessage,
        code: error.code
      };
    }
  }

  // Verify OTP code
  static async verifyOTP(otpCode) {
    try {
      console.log('RealOTPService: Verifying OTP:', otpCode);
      
      if (!this.confirmationResult) {
        throw new Error('No confirmation result found. Please request OTP again.');
      }
      
      // Confirm the verification code
      const userCredential = await this.confirmationResult.confirm(otpCode);
      const user = userCredential.user;
      
      console.log('RealOTPService: OTP verified successfully for user:', user.uid);
      
      return {
        success: true,
        user: {
          uid: user.uid,
          phoneNumber: user.phoneNumber,
          isNewUser: userCredential.additionalUserInfo?.isNewUser || false
        }
      };
      
    } catch (error) {
      console.error('RealOTPService: Error verifying OTP:', error);
      
      let errorMessage = 'Invalid OTP. Please try again.';
      
      if (error.code === 'auth/invalid-verification-code') {
        errorMessage = 'Invalid verification code.';
      } else if (error.code === 'auth/code-expired') {
        errorMessage = 'Verification code has expired. Please request a new one.';
      } else if (error.code === 'auth/session-expired') {
        errorMessage = 'Session expired. Please request OTP again.';
      }
      
      return {
        success: false,
        error: errorMessage,
        code: error.code
      };
    }
  }

  // Resend OTP
  static async resendOTP(phoneNumber) {
    console.log('RealOTPService: Resending OTP');
    this.confirmationResult = null;
    return await this.sendOTP(phoneNumber);
  }

  // Get current user
  static getCurrentUser() {
    return auth.currentUser;
  }

  // Sign out
  static async signOut() {
    try {
      await auth.signOut();
      this.confirmationResult = null;
      this.recaptchaVerifier = null;
      console.log('RealOTPService: User signed out');
      return { success: true };
    } catch (error) {
      console.error('RealOTPService: Error signing out:', error);
      return { success: false, error: error.message };
    }
  }

  // Check authentication state
  static onAuthStateChanged(callback) {
    return auth.onAuthStateChanged(callback);
  }
}

export default RealOTPService;