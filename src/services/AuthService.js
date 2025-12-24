import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = 'user_auth';
const USER_KEY = 'user_data';
const REGISTERED_EMAILS_KEY = 'registered_emails';

export const AuthService = {
  // Save user authentication
  async saveAuth(userData) {
    try {
      console.log('AuthService: Saving auth with userData:', userData);
      await AsyncStorage.setItem(AUTH_KEY, 'true');
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
      
      // Add email to registered emails list
      if (userData.email) {
        await this.addRegisteredEmail(userData.email);
      }
      
      console.log('AuthService: Auth saved successfully');
      return true;
    } catch (error) {
      console.error('AuthService: Error saving auth:', error);
      return false;
    }
  },

  // Check if email is already registered
  async isEmailRegistered(email) {
    try {
      const registeredEmails = await AsyncStorage.getItem(REGISTERED_EMAILS_KEY);
      if (!registeredEmails) return false;
      
      const emailList = JSON.parse(registeredEmails);
      return emailList.includes(email.toLowerCase());
    } catch (error) {
      console.error('AuthService: Error checking email registration:', error);
      return false;
    }
  },

  // Add email to registered emails list
  async addRegisteredEmail(email) {
    try {
      const registeredEmails = await AsyncStorage.getItem(REGISTERED_EMAILS_KEY);
      let emailList = registeredEmails ? JSON.parse(registeredEmails) : [];
      
      const normalizedEmail = email.toLowerCase();
      if (!emailList.includes(normalizedEmail)) {
        emailList.push(normalizedEmail);
        await AsyncStorage.setItem(REGISTERED_EMAILS_KEY, JSON.stringify(emailList));
      }
      
      return true;
    } catch (error) {
      console.error('AuthService: Error adding registered email:', error);
      return false;
    }
  },

  // Check if user is authenticated
  async isAuthenticated() {
    try {
      const auth = await AsyncStorage.getItem(AUTH_KEY);
      console.log('AuthService: Checking auth, result:', auth === 'true');
      return auth === 'true';
    } catch (error) {
      console.error('AuthService: Error checking auth:', error);
      return false;
    }
  },

  // Get user data
  async getUserData() {
    try {
      const userData = await AsyncStorage.getItem(USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  },

  // Logout user
  async logout() {
    try {
      await AsyncStorage.removeItem(AUTH_KEY);
      await AsyncStorage.removeItem(USER_KEY);
      return true;
    } catch (error) {
      console.error('Error logging out:', error);
      return false;
    }
  },

  // Skip onboarding
  async setOnboardingComplete() {
    try {
      await AsyncStorage.setItem('onboarding_complete', 'true');
      return true;
    } catch (error) {
      console.error('Error setting onboarding:', error);
      return false;
    }
  },

  // Check onboarding status
  async isOnboardingComplete() {
    try {
      const complete = await AsyncStorage.getItem('onboarding_complete');
      console.log('AuthService: Onboarding complete check:', complete);
      return complete === 'true';
    } catch (error) {
      console.error('Error checking onboarding:', error);
      return false;
    }
  },

  // Reset all data (for testing)
  async resetAll() {
    try {
      await AsyncStorage.clear();
      console.log('AuthService: All data cleared including registered emails');
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  },

  // Get all registered emails (for debugging)
  async getRegisteredEmails() {
    try {
      const registeredEmails = await AsyncStorage.getItem(REGISTERED_EMAILS_KEY);
      return registeredEmails ? JSON.parse(registeredEmails) : [];
    } catch (error) {
      console.error('AuthService: Error getting registered emails:', error);
      return [];
    }
  },

  // Save setup data (languages and artists)
  async saveSetupData(setupData) {
    try {
      await AsyncStorage.setItem('setup_complete', 'true');
      await AsyncStorage.setItem('setup_data', JSON.stringify(setupData));
      console.log('AuthService: Setup data saved');
      return true;
    } catch (error) {
      console.error('Error saving setup data:', error);
      return false;
    }
  },

  // Check if user has completed setup
  async hasCompletedSetup() {
    try {
      const setupComplete = await AsyncStorage.getItem('setup_complete');
      return setupComplete === 'true';
    } catch (error) {
      console.error('Error checking setup:', error);
      return false;
    }
  },

  // Get setup data
  async getSetupData() {
    try {
      const setupData = await AsyncStorage.getItem('setup_data');
      return setupData ? JSON.parse(setupData) : null;
    } catch (error) {
      console.error('Error getting setup data:', error);
      return null;
    }
  }
};

export default AuthService;