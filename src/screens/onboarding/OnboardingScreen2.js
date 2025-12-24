import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

const OnboardingScreen2 = ({ onNext, onSkip }) => {
  const [isNextEnabled, setIsNextEnabled] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const iconAnim = useRef(new Animated.Value(0)).current;
  const downloadAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const matrixAnims = useRef(Array.from({length: 12}, () => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.timing(fadeAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 8, useNativeDriver: true })
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(iconAnim, { toValue: 1, duration: 3000, useNativeDriver: true }),
        Animated.timing(iconAnim, { toValue: 0, duration: 3000, useNativeDriver: true })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(downloadAnim, { toValue: 1, duration: 2500, useNativeDriver: true }),
        Animated.timing(downloadAnim, { toValue: 0, duration: 500, useNativeDriver: true })
      ])
    ).start();

    // Progress bar animation - 3 seconds to complete
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false
    }).start(() => {
      setIsNextEnabled(true);
    });

    matrixAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.timing(anim, { toValue: 1, duration: 4000 + Math.random() * 3000, useNativeDriver: true })
        ).start();
      }, Math.random() * 3000);
    });
  }, []);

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
                  outputRange: [-150, height + 50]
                })
              }]
            }]}>
              <Text style={styles.matrixText}>♪♫♪♫♪♫</Text>
            </Animated.View>
          ))}
        </View>

        <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <Animated.View style={[styles.illustrationContainer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <View style={styles.illustrationWrapper}>
            <LinearGradient colors={['#FF6B6B', '#4ECDC4', '#45B7D1']} style={styles.illustration}>
              <Animated.View style={[styles.iconContainer, {
                transform: [
                  { scale: iconAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) },
                  { rotate: iconAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-5deg'] }) }
                ]
              }]}>
                <Text style={styles.iconText}>📥</Text>
              </Animated.View>
              <View style={styles.downloadContainer}>
                <View style={styles.downloadBg} />
                <Animated.View style={[styles.downloadBar, {
                  transform: [{ scaleX: downloadAnim }]
                }]} />
              </View>
            </LinearGradient>
            <View style={styles.glowEffect} />
          </View>
        </Animated.View>

        <Animated.View style={[styles.contentContainer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <Text style={styles.title}>Listen Offline Anytime</Text>
          <Text style={styles.description}>
            Download your favorite songs and{'\n'}playlists to enjoy music without{'\n'}internet connection.
          </Text>
        </Animated.View>

        <View style={styles.dotsContainer}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View style={[styles.progressFill, {
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%']
              })
            }]} />
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.nextButton, !isNextEnabled && styles.nextButtonDisabled]} 
          onPress={isNextEnabled ? onNext : null}
          disabled={!isNextEnabled}
        >
          <Text style={[styles.nextText, !isNextEnabled && styles.nextTextDisabled]}>Next</Text>
        </TouchableOpacity>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 30, paddingVertical: 60 },
  skipButton: { alignSelf: 'flex-end', padding: 15, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)' },
  skipText: { fontSize: 16, color: '#E0E0E0', fontWeight: '500' },
  illustrationContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 60 },
  illustrationWrapper: { position: 'relative' },
  illustration: { width: width * 0.75, height: 240, borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: '#FF6B6B', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 },
  iconContainer: { marginBottom: 20 },
  iconText: { fontSize: 80, textShadowColor: 'rgba(255,255,255,0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
  downloadContainer: { position: 'relative', width: 120, height: 8, borderRadius: 4, overflow: 'hidden' },
  downloadBg: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4 },
  downloadBar: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 4, transformOrigin: 'left' },
  glowEffect: { position: 'absolute', width: width * 0.75, height: 240, borderRadius: 30, backgroundColor: 'rgba(255,107,107,0.2)', top: 5, left: 5, zIndex: -1 },
  contentContainer: { alignItems: 'center', marginVertical: 50 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', textAlign: 'center', marginBottom: 25, letterSpacing: 0.5, textShadowColor: 'rgba(255,255,255,0.1)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  description: { fontSize: 17, color: '#B8B8B8', textAlign: 'center', lineHeight: 26, fontWeight: '400', letterSpacing: 0.3 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', marginVertical: 40 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 8 },
  activeDot: { backgroundColor: '#1DB954', shadowColor: '#1DB954', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 8 },
  progressContainer: { alignItems: 'center', marginBottom: 30 },
  progressBar: { width: 200, height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: '#1DB954', borderRadius: 2 },
  nextButton: { backgroundColor: '#1DB954', paddingVertical: 18, paddingHorizontal: 80, borderRadius: 30, alignSelf: 'center', marginBottom: 30, shadowColor: '#1DB954', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 15 },
  nextButtonDisabled: { backgroundColor: '#666666', shadowOpacity: 0 },
  nextText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.5 },
  nextTextDisabled: { color: '#AAAAAA' },
  matrixContainer: { position: 'absolute', width: '100%', height: '100%', opacity: 0.15 },
  matrixColumn: { position: 'absolute', width: 25 },
  matrixText: { fontSize: 14, color: '#1DB954', lineHeight: 18, opacity: 0.7 }
});

export default OnboardingScreen2;