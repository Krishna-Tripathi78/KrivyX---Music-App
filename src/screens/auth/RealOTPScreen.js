import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet, Alert, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import SimpleOTPService from '../../services/SimpleOTPService';

const RealOTPScreen = ({ onBack, onVerify, phoneNumber, onResendSuccess }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const inputRefs = useRef([]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();

    startTimer();
  }, []);

  const startTimer = () => {
    setTimer(30);
    setCanResend(false);
    
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOtpChange = (value, index) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key, index) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter complete 6-digit OTP');
      return;
    }

    setIsVerifying(true);
    
    try {
      console.log('RealOTPScreen: Verifying OTP:', otpCode);
      
      const result = await SimpleOTPService.verifyOTP(phoneNumber, otpCode);
      
      if (result.success) {
        console.log('RealOTPScreen: OTP verification successful');
        Alert.alert(
          'Success!', 
          'Phone number verified successfully',
          [{ text: 'OK', onPress: () => onVerify(result.user) }]
        );
      } else {
        console.log('RealOTPScreen: OTP verification failed:', result.error);
        Alert.alert('Verification Failed', result.error);
        // Clear OTP on failure
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('RealOTPScreen: Unexpected error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    
    try {
      console.log('RealOTPScreen: Resending OTP to:', phoneNumber);
      
      const result = await SimpleOTPService.resendOTP(phoneNumber);
      
      if (result.success) {
        Alert.alert('OTP Sent', result.message);
        setOtp(['', '', '', '', '', '']);
        startTimer();
        onResendSuccess?.();
      } else {
        Alert.alert('Resend Failed', result.error);
      }
    } catch (error) {
      console.error('RealOTPScreen: Resend error:', error);
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Animated.View style={[styles.contentContainer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📱</Text>
          </View>

          <Text style={styles.title}>Verify Your Phone</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit verification code to{'\n'}
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
          </Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => inputRefs.current[index] = ref}
                style={[styles.otpInput, digit && styles.otpInputFilled]}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="numeric"
                maxLength={1}
                textAlign="center"
                autoFocus={index === 0}
                editable={!isVerifying}
              />
            ))}
          </View>

          <View style={styles.timerContainer}>
            {!canResend ? (
              <Text style={styles.timerText}>
                Resend code in <Text style={styles.timerNumber}>{timer}s</Text>
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend} disabled={isResending}>
                <Text style={[styles.resendText, isResending && styles.disabledText]}>
                  {isResending ? 'Sending...' : 'Resend Code'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity 
            style={[
              styles.verifyButton, 
              (!isOtpComplete || isVerifying) && styles.buttonDisabled
            ]} 
            onPress={handleVerify}
            disabled={!isOtpComplete || isVerifying}
          >
            <Text style={styles.verifyText}>
              {isVerifying ? 'Verifying...' : 'Verify'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.changeNumber} onPress={onBack}>
            <Text style={styles.changeNumberText}>Wrong number? Change it</Text>
          </TouchableOpacity>

          {/* Hidden reCAPTCHA container */}
          <View id="recaptcha-container" style={styles.recaptchaContainer} />
          
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>📋 SMS Verification</Text>
            <Text style={styles.infoText}>
              • Check your SMS messages{'\n'}
              • OTP expires in 5 minutes{'\n'}
              • Standard SMS rates may apply{'\n'}
              • Didn't receive? Check spam folder
            </Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 30, paddingVertical: 50 },
  backButton: { alignSelf: 'flex-start', padding: 10, marginBottom: 20 },
  backText: { fontSize: 16, color: '#E0E0E0', fontWeight: '500' },
  contentContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconContainer: { marginBottom: 30 },
  icon: { fontSize: 80 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', marginBottom: 15, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#CCCCCC', textAlign: 'center', marginBottom: 40, lineHeight: 24 },
  phoneNumber: { color: '#1DB954', fontWeight: '600' },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30, width: '100%', paddingHorizontal: 20 },
  otpInput: { width: 45, height: 55, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 2, borderColor: 'transparent', fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  otpInputFilled: { borderColor: '#1DB954', backgroundColor: 'rgba(29,185,84,0.1)' },
  timerContainer: { marginBottom: 40 },
  timerText: { fontSize: 16, color: '#888888' },
  timerNumber: { color: '#1DB954', fontWeight: '600' },
  resendText: { fontSize: 16, color: '#1DB954', fontWeight: '600' },
  disabledText: { color: '#666666' },
  verifyButton: { backgroundColor: '#1DB954', paddingVertical: 18, paddingHorizontal: 80, borderRadius: 15, marginBottom: 20 },
  buttonDisabled: { backgroundColor: '#666666' },
  verifyText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  changeNumber: { marginBottom: 20 },
  changeNumberText: { fontSize: 14, color: '#888888' },
  recaptchaContainer: { position: 'absolute', top: -1000, left: -1000, width: 1, height: 1 },
  infoContainer: { backgroundColor: 'rgba(29,185,84,0.1)', borderRadius: 10, padding: 15, marginTop: 10 },
  infoTitle: { fontSize: 14, fontWeight: 'bold', color: '#1DB954', marginBottom: 8 },
  infoText: { fontSize: 12, color: '#CCCCCC', lineHeight: 18 }
});

export default RealOTPScreen;