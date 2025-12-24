// Simple OTP service for development/testing
export class SimpleOTPService {
  static sentOTPs = new Map(); // Store sent OTPs temporarily
  
  // Generate random 6-digit OTP
  static generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Send OTP (simulated)
  static async sendOTP(phoneNumber) {
    try {
      console.log('SimpleOTPService: Sending OTP to', phoneNumber);
      
      // Format phone number
      const formattedNumber = phoneNumber.startsWith('+91') 
        ? phoneNumber 
        : `+91${phoneNumber}`;
      
      // Generate OTP
      const otp = this.generateOTP();
      
      // Store OTP with expiry (5 minutes)
      const expiryTime = Date.now() + (5 * 60 * 1000);
      this.sentOTPs.set(formattedNumber, { otp, expiryTime });
      
      // Simulate SMS sending delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`SimpleOTPService: OTP ${otp} sent to ${formattedNumber}`);
      console.log('📱 SMS Message:', `Your KrivyX verification code is: ${otp}. Valid for 5 minutes. Don't share this code with anyone.`);
      
      return {
        success: true,
        message: `OTP sent to ${formattedNumber}`,
        // For development - show OTP in console
        developmentOTP: otp
      };
      
    } catch (error) {
      console.error('SimpleOTPService: Error sending OTP:', error);
      return {
        success: false,
        error: 'Failed to send OTP. Please try again.'
      };
    }
  }

  // Verify OTP
  static async verifyOTP(phoneNumber, otpCode) {
    try {
      console.log('SimpleOTPService: Verifying OTP for', phoneNumber);
      
      const formattedNumber = phoneNumber.startsWith('+91') 
        ? phoneNumber 
        : `+91${phoneNumber}`;
      
      const storedData = this.sentOTPs.get(formattedNumber);
      
      if (!storedData) {
        return {
          success: false,
          error: 'No OTP found. Please request a new one.'
        };
      }
      
      // Check if OTP expired
      if (Date.now() > storedData.expiryTime) {
        this.sentOTPs.delete(formattedNumber);
        return {
          success: false,
          error: 'OTP has expired. Please request a new one.'
        };
      }
      
      // Verify OTP
      if (storedData.otp === otpCode) {
        // Remove used OTP
        this.sentOTPs.delete(formattedNumber);
        
        console.log('SimpleOTPService: OTP verified successfully');
        
        return {
          success: true,
          user: {
            uid: `user_${Date.now()}`,
            phoneNumber: formattedNumber,
            isNewUser: true,
            verifiedAt: new Date().toISOString()
          }
        };
      } else {
        return {
          success: false,
          error: 'Invalid OTP. Please try again.'
        };
      }
      
    } catch (error) {
      console.error('SimpleOTPService: Error verifying OTP:', error);
      return {
        success: false,
        error: 'Verification failed. Please try again.'
      };
    }
  }

  // Resend OTP
  static async resendOTP(phoneNumber) {
    console.log('SimpleOTPService: Resending OTP');
    
    // Remove old OTP
    const formattedNumber = phoneNumber.startsWith('+91') 
      ? phoneNumber 
      : `+91${phoneNumber}`;
    
    this.sentOTPs.delete(formattedNumber);
    
    // Send new OTP
    return await this.sendOTP(phoneNumber);
  }

  // Clear all OTPs (for testing)
  static clearAllOTPs() {
    this.sentOTPs.clear();
    console.log('SimpleOTPService: All OTPs cleared');
  }

  // Get stored OTPs (for debugging)
  static getStoredOTPs() {
    const otps = {};
    this.sentOTPs.forEach((value, key) => {
      otps[key] = {
        otp: value.otp,
        expiresAt: new Date(value.expiryTime).toLocaleTimeString()
      };
    });
    return otps;
  }
}

export default SimpleOTPService;