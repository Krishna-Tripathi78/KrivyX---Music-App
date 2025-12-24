import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const OTPScreen = ({ onBack, onVerify, phoneNumber }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const inputRefs = useRef([]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();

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

    return () => clearInterval(countdown);
  }, []);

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

  const handleVerify = () => {
    const otpCode = otp.join('');
    console.log('OTP Verify button pressed, OTP:', otpCode);
    if (otpCode.length === 6) {
      console.log('OTP is complete, calling onVerify');
      onVerify(otpCode);
    } else {
      console.log('OTP incomplete, showing error');
      Alert.alert('Error', 'Please enter complete OTP');
    }
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    Alert.alert('OTP Sent', 'New OTP has been sent to your phone');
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
            We've sent a 6-digit code to{'\n'}
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
          </Text>
          
          {/* Mock OTP Info */}
          <View style={styles.mockOtpContainer}>
            <Text style={styles.mockOtpTitle}>🧪 For Testing:</Text>
            <Text style={styles.mockOtpText}>Enter any 6-digit code (e.g., 123456)</Text>
          </View>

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
              />
            ))}
          </View>

          <View style={styles.timerContainer}>
            {!canResend ? (
              <Text style={styles.timerText}>
                Resend code in <Text style={styles.timerNumber}>{timer}s</Text>
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendText}>Resend Code</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity 
            style={[styles.verifyButton, !isOtpComplete && styles.buttonDisabled]} 
            onPress={handleVerify}
            disabled={!isOtpComplete}
          >
            <Text style={styles.verifyText}>Verify</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.changeNumber}>
            <Text style={styles.changeNumberText}>Wrong number? Change it</Text>
          </TouchableOpacity>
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
  verifyButton: { backgroundColor: '#1DB954', paddingVertical: 18, paddingHorizontal: 80, borderRadius: 15, marginBottom: 20 },
  buttonDisabled: { backgroundColor: '#666666' },
  verifyText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  changeNumber: { marginTop: 10 },
  changeNumberText: { fontSize: 14, color: '#888888' },
  mockOtpContainer: { backgroundColor: 'rgba(29,185,84,0.1)', borderRadius: 10, padding: 15, marginBottom: 20, alignItems: 'center' },
  mockOtpTitle: { fontSize: 14, fontWeight: 'bold', color: '#1DB954', marginBottom: 5 },
  mockOtpText: { fontSize: 12, color: '#CCCCCC', textAlign: 'center' }
});

export default OTPScreen;