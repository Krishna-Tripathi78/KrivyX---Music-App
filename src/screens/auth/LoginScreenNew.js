import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet, KeyboardAvoidingView, ScrollView, Platform, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const LoginScreenNew = ({ onBack, onLogin, onSignUp, onPhoneLogin }) => {
  const [loginType, setLoginType] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailValid, setEmailValid] = useState(true);
  const [phoneValid, setPhoneValid] = useState(true);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const matrixAnims = useRef(Array.from({length: 12}, () => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();

    matrixAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.timing(anim, { toValue: 1, duration: 4000 + Math.random() * 3000, useNativeDriver: true })
        ).start();
      }, Math.random() * 3000);
    });
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    if (text.length > 0) {
      setEmailValid(validateEmail(text));
    } else {
      setEmailValid(true);
    }
  };

  const handlePhoneChange = (text) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 10) {
      setPhoneNumber(cleaned);
      if (cleaned.length > 0) {
        setPhoneValid(validatePhone(cleaned));
      } else {
        setPhoneValid(true);
      }
    }
  };

  const handleLogin = () => {
    console.log('Login button pressed, type:', loginType);
    if (loginType === 'phone') {
      console.log('Calling onPhoneLogin with:', phoneNumber);
      onPhoneLogin(phoneNumber);
    } else {
      console.log('Calling onLogin with email:', email);
      onLogin({ email, name: email.split('@')[0] });
    }
  };

  const isFormValid = () => {
    if (loginType === 'email') {
      return emailValid && email && password;
    } else {
      return phoneValid && phoneNumber;
    }
  };

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        <View style={styles.matrixContainer}>
          {matrixAnims.map((anim, index) => (
            <Animated.View key={index} style={[styles.matrixColumn, {
              left: `${(index * 8.5)}%`,
              transform: [{
                translateY: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-150, 800]
                })
              }]
            }]}>
              <Text style={styles.matrixText}>♪♫♪♫♪♫</Text>
            </Animated.View>
          ))}
        </View>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            <Animated.View style={[styles.logoContainer, {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }]}>
              <View style={styles.logoBox}>
                <Image source={require('../../../KrivyX Logo.png')} style={styles.logoImage} />
              </View>
            </Animated.View>

            <Animated.View style={[styles.welcomeContainer, {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }]}>
              <Text style={styles.welcomeTitle}>Welcome Back!</Text>
              <Text style={styles.welcomeSubtitle}>Log in to your account</Text>
            </Animated.View>

            <Animated.View style={[styles.formContainer, {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }]}>
              <View style={styles.tabContainer}>
                <TouchableOpacity 
                  style={[styles.tab, loginType === 'email' && styles.activeTab]} 
                  onPress={() => setLoginType('email')}
                >
                  <Text style={[styles.tabText, loginType === 'email' && styles.activeTabText]}>Email</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.tab, loginType === 'phone' && styles.activeTab]} 
                  onPress={() => setLoginType('phone')}
                >
                  <Text style={[styles.tabText, loginType === 'phone' && styles.activeTabText]}>Phone</Text>
                </TouchableOpacity>
              </View>

              {loginType === 'email' ? (
                <>
                  <View style={[styles.inputContainer, !emailValid && styles.inputError]}>
                    <Text style={styles.inputIcon}>📧</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Email"
                      placeholderTextColor="#888"
                      value={email}
                      onChangeText={handleEmailChange}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoComplete="email"
                    />
                  </View>
                  {!emailValid && <Text style={styles.errorText}>Please enter a valid email</Text>}

                  <View style={styles.inputContainer}>
                    <Text style={styles.inputIcon}>🔒</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Password"
                      placeholderTextColor="#888"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                      autoComplete="password"
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Text style={styles.eyeIcon}>{showPassword ? '👁' : '👁🗨'}</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <View style={[styles.inputContainer, !phoneValid && styles.inputError]}>
                  <Text style={styles.inputIcon}>📱</Text>
                  <Text style={styles.countryCode}>+91</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Phone Number"
                    placeholderTextColor="#888"
                    value={phoneNumber}
                    onChangeText={handlePhoneChange}
                    keyboardType="numeric"
                    maxLength={10}
                  />
                </View>
              )}
              {loginType === 'phone' && !phoneValid && <Text style={styles.errorText}>Please enter a valid phone number</Text>}

              {loginType === 'email' && (
                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity 
                style={[styles.loginButton, !isFormValid() && styles.buttonDisabled]} 
                onPress={handleLogin}
                disabled={!isFormValid()}
              >
                <Text style={styles.loginText}>{loginType === 'phone' ? 'Send OTP' : 'Log In'}</Text>
              </TouchableOpacity>
              


              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity style={styles.googleButton}>
                <Text style={styles.googleIcon}>G</Text>
                <Text style={styles.googleText}>Continue with Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.signUpContainer} onPress={onSignUp}>
                <Text style={styles.signUpText}>Don't have an account? <Text style={styles.signUpLink}>Sign Up</Text></Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 30, paddingVertical: 50 },
  backButton: { alignSelf: 'flex-start', padding: 10, marginBottom: 20 },
  backText: { fontSize: 16, color: '#E0E0E0', fontWeight: '500' },
  logoContainer: { alignItems: 'center', marginVertical: 30 },
  logoBox: { alignItems: 'center', width: 200, height: 200, justifyContent: 'center' },
  logoImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  welcomeContainer: { alignItems: 'center', marginBottom: 40 },
  welcomeTitle: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', marginBottom: 8 },
  welcomeSubtitle: { fontSize: 16, color: '#CCCCCC' },
  formContainer: { flex: 1 },
  tabContainer: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, marginBottom: 20, padding: 4 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: '#1DB954' },
  tabText: { fontSize: 16, color: '#888888', fontWeight: '600' },
  activeTabText: { color: '#FFFFFF' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, paddingHorizontal: 15, paddingVertical: 15, marginBottom: 15, borderWidth: 1, borderColor: 'transparent' },
  inputError: { borderColor: '#FF6B6B' },
  inputIcon: { fontSize: 20, marginRight: 10 },
  textInput: { flex: 1, fontSize: 16, color: '#FFFFFF' },
  eyeIcon: { fontSize: 20, padding: 5 },
  countryCode: { fontSize: 16, color: '#FFFFFF', marginRight: 10, fontWeight: '600' },
  errorText: { color: '#FF6B6B', fontSize: 12, marginBottom: 10, marginLeft: 15 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 25 },
  forgotText: { fontSize: 14, color: '#1DB954' },
  loginButton: { backgroundColor: '#1DB954', paddingVertical: 18, borderRadius: 15, alignItems: 'center', marginBottom: 25 },
  buttonDisabled: { backgroundColor: '#666666' },
  loginText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#444444' },
  dividerText: { marginHorizontal: 15, fontSize: 14, color: '#888888' },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingVertical: 15, borderRadius: 15, marginBottom: 30 },
  googleIcon: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginRight: 10 },
  googleText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600' },
  signUpContainer: { alignItems: 'center' },
  signUpText: { fontSize: 14, color: '#CCCCCC' },
  signUpLink: { color: '#1DB954', fontWeight: '600' },
  matrixContainer: { position: 'absolute', width: '100%', height: '100%', opacity: 0.15 },
  matrixColumn: { position: 'absolute', width: 25 },
  matrixText: { fontSize: 14, color: '#1DB954', lineHeight: 18, opacity: 0.7 },
  debugText: { fontSize: 12, color: '#FFFF00', textAlign: 'center', marginTop: 10 }
});

export default LoginScreenNew;