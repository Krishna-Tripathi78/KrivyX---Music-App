import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const SplashScreen = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.1, duration: 600, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true })
        ]),
        { iterations: 2 }
      )
    ]).start();

    setTimeout(() => {
      onFinish?.();
    }, 3000);
  }, []);

  return (
    <>
      <StatusBar hidden />
      <LinearGradient colors={['#4A148C', '#000000']} style={styles.container}>
      <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: pulseAnim }] }]}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>🎵</Text>
        </View>
      </Animated.View>
      
      <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>KrivyX</Animated.Text>
      <Animated.View style={[styles.divider, { opacity: fadeAnim }]} />
      <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>Your Music, Your Way</Animated.Text>
      <Animated.Text style={[styles.loading, { opacity: fadeAnim }]}>Loading...</Animated.Text>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { marginBottom: 40 },
  logoPlaceholder: { width: 120, height: 120, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  logoText: { fontSize: 60, color: '#FFFFFF' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10 },
  divider: { width: 150, height: 2, backgroundColor: '#FFFFFF', marginBottom: 20 },
  subtitle: { fontSize: 16, color: '#CCCCCC', marginBottom: 60 },
  loading: { fontSize: 14, color: '#888888', position: 'absolute', bottom: 80 }
});

export default SplashScreen;