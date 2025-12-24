import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet, KeyboardAvoidingView, ScrollView, Platform, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import AuthService from '../../services/AuthService';

const SignupScreen = ({ onBack, onSignup, onLogin }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [firstNameValid, setFirstNameValid] = useState(true);
  const [lastNameValid, setLastNameValid] = useState(true);
  const [emailValid, setEmailValid] = useState(true);
  const [emailExists, setEmailExists] = useState(false);
  const [passwordValid, setPasswordValid] = useState(true);
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(true);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const matrixAnims = useRef(Array.from({length: 12}, () => new Animated.Value(0))).current;
  const inputAnims = useRef(Array.from({length: 5}, () => new Animated.Value(0))).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;
  const logoRotateAnim = useRef(new Animated.Value(0)).current;
  const floatingAnims = useRef(Array.from({length: 8}, () => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();

    // Logo rotation animation
    Animated.loop(
      Animated.timing(logoRotateAnim, { toValue: 1, duration: 8000, useNativeDriver: true })
    ).start();

    // Staggered input animations
    inputAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.spring(anim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true
        }).start();
      }, 200 + index * 150);
    });

    // Button animation
    setTimeout(() => {
      Animated.spring(buttonAnim, {
        toValue: 1,
        tension: 80,
        friction: 6,
        useNativeDriver: true
      }).start();
    }, 1200);

    // Floating elements
    floatingAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(anim, { toValue: 1, duration: 3000 + Math.random() * 2000, useNativeDriver: true }),
            Animated.timing(anim, { toValue: 0, duration: 3000 + Math.random() * 2000, useNativeDriver: true })
          ])
        ).start();
      }, Math.random() * 2000);
    });

    matrixAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.timing(anim, { toValue: 1, duration: 4000 + Math.random() * 3000, useNativeDriver: true })
        ).start();
      }, Math.random() * 3000);
    });
  }, []);

  const validateName = (name) => {
    return name.length >= 2;
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleFirstNameChange = (text) => {
    setFirstName(text);
    if (text.length > 0) {
      setFirstNameValid(validateName(text));
    } else {
      setFirstNameValid(true);
    }
  };

  const handleLastNameChange = (text) => {
    setLastName(text);
    if (text.length > 0) {
      setLastNameValid(validateName(text));
    } else {
      setLastNameValid(true);
    }
  };

  const handleEmailChange = async (text) => {
    setEmail(text);
    setEmailExists(false);
    
    if (text.length > 0) {
      const isValidFormat = validateEmail(text);
      setEmailValid(isValidFormat);
      
      // Check if email already exists only if format is valid
      if (isValidFormat) {
        const exists = await AuthService.isEmailRegistered(text);
        setEmailExists(exists);
      }
    } else {
      setEmailValid(true);
    }
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (text.length > 0) {
      setPasswordValid(validatePassword(text));
    } else {
      setPasswordValid(true);
    }
    
    if (confirmPassword.length > 0) {
      setConfirmPasswordValid(text === confirmPassword);
    }
  };

  const handleConfirmPasswordChange = (text) => {
    setConfirmPassword(text);
    if (text.length > 0) {
      setConfirmPasswordValid(text === password);
    } else {
      setConfirmPasswordValid(true);
    }
  };

  const getPasswordStrength = () => {
    if (password.length === 0) return '';
    if (password.length < 6) return 'Weak';
    if (password.length < 8) return 'Fair';
    if (validatePassword(password)) return 'Strong';
    return 'Good';
  };

  const getPasswordStrengthColor = () => {
    const strength = getPasswordStrength();
    switch (strength) {
      case 'Weak': return '#FF6B6B';
      case 'Fair': return '#FFB347';
      case 'Good': return '#87CEEB';
      case 'Strong': return '#1DB954';
      default: return 'transparent';
    }
  };

  const isFormValid = () => {
    const valid = firstNameValid && lastNameValid && emailValid && !emailExists && passwordValid && confirmPasswordValid && 
           firstName && lastName && email && password && confirmPassword && agreeTerms;
    return valid;
  };

  const handleSignup = async () => {
    if (isFormValid()) {
      onSignup && onSignup({ name: firstName, fullName: `${firstName} ${lastName}`, email });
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
          {floatingAnims.map((anim, index) => (
            <Animated.View key={`float-${index}`} style={[styles.floatingElement, {
              left: `${10 + (index * 12)}%`,
              top: `${20 + (index * 8)}%`,
              opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.8] }),
              transform: [{
                translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -20] })
              }, {
                scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1.2] })
              }]
            }]}>
              <Text style={styles.floatingText}>{['🎵', '🎶', '🎤', '🎧', '🎸', '🥁', '🎹', '🎺'][index]}</Text>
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
              transform: [
                { translateY: slideAnim },
                { rotate: logoRotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) },
                { scale: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }
              ]
            }]}>
              <View style={styles.logoBox}>
                <Animated.View style={[styles.logoGlow, {
                  opacity: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.6] })
                }]} />
                <Image source={require('../../../KrivyX Logo.png')} style={styles.logoImage} />
              </View>
            </Animated.View>

            <Animated.View style={[styles.welcomeContainer, {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }]}>
              <Text style={styles.welcomeTitle}>Create Account</Text>
              <Text style={styles.welcomeSubtitle}>Start your music journey</Text>
            </Animated.View>

            <Animated.View style={[styles.formContainer, {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }]}>
              <Animated.View style={[styles.inputContainer, !firstNameValid && styles.inputError, {
                opacity: inputAnims[0],
                transform: [{ translateX: inputAnims[0].interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) }]
              }]}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="First Name"
                  placeholderTextColor="#888"
                  value={firstName}
                  onChangeText={handleFirstNameChange}
                  autoCapitalize="words"
                />
              </Animated.View>
              {!firstNameValid && <Text style={styles.errorText}>First name must be at least 2 characters</Text>}

              <Animated.View style={[styles.inputContainer, !lastNameValid && styles.inputError, {
                opacity: inputAnims[1],
                transform: [{ translateX: inputAnims[1].interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }]
              }]}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Last Name"
                  placeholderTextColor="#888"
                  value={lastName}
                  onChangeText={handleLastNameChange}
                  autoCapitalize="words"
                />
              </Animated.View>
              {!lastNameValid && <Text style={styles.errorText}>Last name must be at least 2 characters</Text>}

              <View style={[styles.inputContainer, (!emailValid || emailExists) && styles.inputError]}>
                <Text style={styles.inputIcon}>📧</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Email"
                  placeholderTextColor="#888"
                  value={email}
                  onChangeText={handleEmailChange}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {!emailValid && <Text style={styles.errorText}>Please enter a valid email</Text>}
              {emailExists && <Text style={styles.errorText}>This email is already registered. Please use a different email or try logging in.</Text>}

              <View style={[styles.inputContainer, !passwordValid && styles.inputError]}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Password"
                  placeholderTextColor="#888"
                  value={password}
                  onChangeText={handlePasswordChange}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Text style={styles.eyeIcon}>{showPassword ? '👁' : '👁🗨'}</Text>
                </TouchableOpacity>
              </View>
              {password.length > 0 && (
                <View style={styles.passwordStrengthContainer}>
                  <Text style={[styles.passwordStrengthText, { color: getPasswordStrengthColor() }]}>
                    {getPasswordStrength()}
                  </Text>
                  <View style={styles.passwordStrengthBar}>
                    <View style={[styles.passwordStrengthFill, { 
                      width: `${getPasswordStrength() === 'Strong' ? 100 : getPasswordStrength() === 'Good' ? 75 : getPasswordStrength() === 'Fair' ? 50 : 25}%`,
                      backgroundColor: getPasswordStrengthColor() 
                    }]} />
                  </View>
                </View>
              )}
              {!passwordValid && password.length > 0 && (
                <Text style={styles.errorText}>Password must be 8+ chars with uppercase & number</Text>
              )}

              <View style={[styles.inputContainer, !confirmPasswordValid && styles.inputError]}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Confirm Password"
                  placeholderTextColor="#888"
                  value={confirmPassword}
                  onChangeText={handleConfirmPasswordChange}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Text style={styles.eyeIcon}>{showConfirmPassword ? '👁' : '👁🗨'}</Text>
                </TouchableOpacity>
              </View>
              {!confirmPasswordValid && confirmPassword.length > 0 && (
                <Text style={styles.errorText}>Passwords do not match</Text>
              )}

              <TouchableOpacity 
                style={styles.checkboxContainer} 
                onPress={() => setAgreeTerms(!agreeTerms)}
              >
                <Text style={[styles.checkbox, agreeTerms && styles.checkboxChecked]}>
                  {agreeTerms ? '☑' : '☐'}
                </Text>
                <Text style={styles.checkboxText}>
                  I agree to <Text style={styles.linkText}>Terms & Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              <Animated.View style={{
                opacity: buttonAnim,
                transform: [{ scale: buttonAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }]
              }}>
                <TouchableOpacity 
                  style={[styles.signupButton, !isFormValid() && styles.buttonDisabled]} 
                  onPress={handleSignup}
                  disabled={!isFormValid()}
                >
                  <Text style={styles.signupText}>Sign Up</Text>
                </TouchableOpacity>
              </Animated.View>
              


              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity style={styles.googleButton}>
                <Text style={styles.googleIcon}>G</Text>
                <Text style={styles.googleText}>Continue with Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.loginContainer} onPress={onLogin}>
                <Text style={styles.loginText}>Already have an account? <Text style={styles.loginLink}>Log In</Text></Text>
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
  logoContainer: { alignItems: 'center', marginVertical: 20 },
  logoBox: { alignItems: 'center', width: 150, height: 150, justifyContent: 'center', position: 'relative' },
  logoGlow: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: '#1DB954', shadowColor: '#1DB954', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 20 },
  logoImage: { width: '100%', height: '100%', resizeMode: 'contain', zIndex: 1 },
  welcomeContainer: { alignItems: 'center', marginBottom: 30 },
  welcomeTitle: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', marginBottom: 8 },
  welcomeSubtitle: { fontSize: 16, color: '#CCCCCC' },
  formContainer: { flex: 1 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, paddingHorizontal: 15, paddingVertical: 15, marginBottom: 15, borderWidth: 1, borderColor: 'transparent' },
  inputError: { borderColor: '#FF6B6B' },
  inputIcon: { fontSize: 20, marginRight: 10 },
  textInput: { flex: 1, fontSize: 16, color: '#FFFFFF' },
  eyeIcon: { fontSize: 20, padding: 5 },
  errorText: { color: '#FF6B6B', fontSize: 12, marginBottom: 10, marginLeft: 15 },
  passwordStrengthContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, marginLeft: 15 },
  passwordStrengthText: { fontSize: 12, fontWeight: '600', marginRight: 10 },
  passwordStrengthBar: { flex: 1, height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2 },
  passwordStrengthFill: { height: '100%', borderRadius: 2 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  checkbox: { fontSize: 20, marginRight: 10, color: '#888888' },
  checkboxChecked: { color: '#1DB954' },
  checkboxText: { fontSize: 14, color: '#CCCCCC', flex: 1 },
  linkText: { color: '#1DB954', fontWeight: '600' },
  signupButton: { backgroundColor: '#1DB954', paddingVertical: 18, borderRadius: 15, alignItems: 'center', marginBottom: 25 },
  buttonDisabled: { backgroundColor: '#666666' },
  signupText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#444444' },
  dividerText: { marginHorizontal: 15, fontSize: 14, color: '#888888' },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingVertical: 15, borderRadius: 15, marginBottom: 30 },
  googleIcon: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginRight: 10 },
  googleText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600' },
  loginContainer: { alignItems: 'center' },
  loginText: { fontSize: 14, color: '#CCCCCC' },
  loginLink: { color: '#1DB954', fontWeight: '600' },
  matrixContainer: { position: 'absolute', width: '100%', height: '100%', opacity: 0.15 },
  matrixColumn: { position: 'absolute', width: 25 },
  matrixText: { fontSize: 14, color: '#1DB954', lineHeight: 18, opacity: 0.7 },
  floatingElement: { position: 'absolute', width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  floatingText: { fontSize: 20, opacity: 0.6 },

});

export default SignupScreen;