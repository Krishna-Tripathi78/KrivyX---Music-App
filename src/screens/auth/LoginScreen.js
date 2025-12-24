import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet, KeyboardAvoidingView, ScrollView, Platform, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import AuthService from '../../services/AuthService';

const LoginScreen = ({ onBack, onLogin, onSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailValid, setEmailValid] = useState(true);
  const [emailNotFound, setEmailNotFound] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = async (text) => {
    setEmail(text);
    setEmailNotFound(false);
    
    if (text.length > 0) {
      const isValidFormat = validateEmail(text);
      setEmailValid(isValidFormat);
      
      // Check if email exists only if format is valid
      if (isValidFormat) {
        const exists = await AuthService.isEmailRegistered(text);
        setEmailNotFound(!exists);
      }
    } else {
      setEmailValid(true);
    }
  };

  const handleLogin = async () => {
    if (email && password) {
      onLogin && onLogin({ email, name: email.split('@')[0] });
    } else {
      Alert.alert('Login Failed', 'Please enter email and password');
    }
  };

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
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
              <View style={[styles.inputContainer, (!emailValid || emailNotFound) && styles.inputError]}>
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
              {emailNotFound && <Text style={styles.errorText}>Email not found. Please check your email or sign up for a new account.</Text>}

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
                  <Text style={styles.eyeIcon}>{showPassword ? '👁' : '👁‍🗨'}</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.loginButton, (!emailValid || !email || !password) && styles.buttonDisabled]} 
                onPress={handleLogin}
                disabled={!emailValid || !email || !password}
              >
                <Text style={styles.loginText}>Log In</Text>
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
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, paddingHorizontal: 15, paddingVertical: 15, marginBottom: 15, borderWidth: 1, borderColor: 'transparent' },
  inputError: { borderColor: '#FF6B6B' },
  inputIcon: { fontSize: 20, marginRight: 10 },
  textInput: { flex: 1, fontSize: 16, color: '#FFFFFF' },
  eyeIcon: { fontSize: 20, padding: 5 },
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
  signUpLink: { color: '#1DB954', fontWeight: '600' }
});

export default LoginScreen;