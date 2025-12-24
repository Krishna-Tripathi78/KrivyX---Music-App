import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, Animated, StyleSheet, TouchableOpacity } from 'react-native';
// import './firebase'; // Initialize Firebase
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import OnboardingScreen from './src/screens/onboarding/OnboardingScreen';
import OnboardingScreen2 from './src/screens/onboarding/OnboardingScreen2';
import OnboardingScreen3 from './src/screens/onboarding/OnboardingScreen3';
import LoginScreenNew from './src/screens/auth/LoginScreenNew';
import SignupScreen from './src/screens/auth/SignupScreen';
import OTPScreen from './src/screens/auth/OTPScreen';
import AuthService from './src/services/AuthService';
// import { FirebaseAuthService } from './FirebaseAuthService';

import SimpleOTPService from './src/services/SimpleOTPService';
import RealOTPScreen from './src/screens/auth/RealOTPScreen';
import HomeScreen from './src/screens/main/HomeScreen';
import LanguageSelectionScreen from './src/screens/selection/LanguageSelectionScreen';
import ArtistSelectionScreen from './src/screens/selection/ArtistSelectionScreen';
import SearchScreen from './src/screens/main/SearchScreen';
import SongListScreen from './src/screens/main/SongListScreen';
import { Alert } from 'react-native';


const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [showLogin, setShowLogin] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showLanguageSelection, setShowLanguageSelection] = useState(false);
  const [showArtistSelection, setShowArtistSelection] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showSongList, setShowSongList] = useState(false);
  const [songListData, setSongListData] = useState({ songs: [], title: '', searchQuery: '' });
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const textAnims = useRef(Array.from({length: 6}, () => new Animated.Value(0))).current;
  const finalTextAnim = useRef(new Animated.Value(0)).current;
  const matrixAnims = useRef(Array.from({length: 15}, () => new Animated.Value(0))).current;
  const beatAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Firebase Auth State Listener - Temporarily disabled
    // const unsubscribe = FirebaseAuthService.onAuthStateChanged((user) => {
    //   if (user) {
    //     console.log('Firebase user logged in:', user.uid);
    //     setIsAuthenticated(true);
    //   } else {
    //     console.log('Firebase user logged out');
    //     setIsAuthenticated(false);
    //   }
    // });

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.3, duration: 600, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 100, friction: 8, useNativeDriver: true })
      ]),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      Animated.timing(rotateAnim, { toValue: 1, duration: 1200, useNativeDriver: true })
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(bounceAnim, { toValue: 0, duration: 2000, useNativeDriver: true })
      ])
    ).start();

    matrixAnims.forEach((anim, index) => {
      setTimeout(() => {
        Animated.loop(
          Animated.timing(anim, { toValue: 1, duration: 3000 + Math.random() * 2000, useNativeDriver: true })
        ).start();
      }, Math.random() * 2000);
    });

    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(beatAnim, { toValue: 1.15, duration: 400, useNativeDriver: true }),
          Animated.timing(beatAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(beatAnim, { toValue: 1.08, duration: 300, useNativeDriver: true }),
          Animated.timing(beatAnim, { toValue: 1, duration: 300, useNativeDriver: true })
        ])
      ).start();
    }, 1500);

    setTimeout(() => {
      Animated.timing(progressAnim, { toValue: 1, duration: 2000, useNativeDriver: true }).start();
    }, 500);

    setTimeout(() => {
      textAnims.forEach((anim, index) => {
        setTimeout(() => {
          Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
        }, index * 100);
      });
    }, 800);

    setTimeout(() => {
      Animated.timing(finalTextAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, 2800);

    setTimeout(async () => {
      setIsLoading(false);
      setShowOnboarding(true);
    }, 4000);

    // return () => unsubscribe(); // Cleanup listener
  }, []);

  const handleLogin = async (userData = {}) => {
    console.log('App.js: handleLogin called with userData:', userData);
    try {
      // Save user data locally for app state
      await AuthService.saveAuth(userData);
      console.log('App.js: Auth saved successfully');
      
      // Check if user has completed language/artist selection
      const hasCompletedSetup = await AuthService.hasCompletedSetup();
      
      if (!hasCompletedSetup) {
        console.log('App.js: New user - showing setup screens');
        setShowLogin(false);
        setShowOTP(false);
        setShowSignup(false);
        setShowLanguageSelection(true);
      } else {
        console.log('App.js: Existing user - going to main app');
        setIsAuthenticated(true);
        setShowLogin(false);
        setShowOTP(false);
        setShowSignup(false);
      }

      console.log('App.js: All states updated');
    } catch (error) {
      console.error('App.js: Error in handleLogin:', error);
    }
  };

  const handleOnboardingComplete = async () => {
    await AuthService.setOnboardingComplete();

    setOnboardingComplete(true);
    setShowOnboarding(false);
    setShowLogin(true);
  };

  if (isLoading) {
    // Show splash screen while checking auth
  }

  if (showOnboarding) {
    if (onboardingStep === 1) {
      return <OnboardingScreen 
        onNext={() => {
          setOnboardingStep(2);
        }} 
        onSkip={() => {
          handleOnboardingComplete();
        }} 
      />;
    }
    if (onboardingStep === 2) {
      return <OnboardingScreen2 
        onNext={() => {
          setOnboardingStep(3);
        }} 
        onSkip={() => {
          handleOnboardingComplete();
        }} 
      />;
    }
    if (onboardingStep === 3) {
      return <OnboardingScreen3 onGetStarted={handleOnboardingComplete} />;
    }
  }



  if (showLanguageSelection) {
    return <LanguageSelectionScreen 
      onNext={(languages) => {
        setSelectedLanguages(languages);
        setShowLanguageSelection(false);
        setShowArtistSelection(true);
      }} 
    />;
  }

  if (showArtistSelection) {
    return <ArtistSelectionScreen 
      selectedLanguages={selectedLanguages}
      onNext={async (artists) => {
        await AuthService.saveSetupData({ languages: selectedLanguages, artists });
        setShowArtistSelection(false);
        setIsAuthenticated(true);
      }} 
    />;
  }

  if (showSongList) {
    return <SongListScreen 
      onBack={() => setShowSongList(false)}
      songs={songListData.songs}
      title={songListData.title}
      searchQuery={songListData.searchQuery}
    />;
  }

  if (showSearch) {
    return <SearchScreen 
      onBack={() => setShowSearch(false)}
      onShowSongList={(songs, title, searchQuery) => {
        setSongListData({ songs, title, searchQuery });
        setShowSongList(true);
      }}
    />;
  }

  if (isAuthenticated) {
    return <HomeScreen 
      onBack={async () => {
        // await FirebaseAuthService.logout();
        await AuthService.logout();
        setShowLogin(true);
      }}
      onSearch={() => setShowSearch(true)}
    />;
  }

  if (showLogin) {
    return <LoginScreenNew 
      onBack={() => setShowLogin(false)} 
      onLogin={(userData) => {
        console.log('App.js: Email login called, logging in directly');
        handleLogin({ email: userData.email || 'user@example.com', name: userData.name, uid: `user_${Date.now()}` });
      }} 
      onPhoneLogin={async (phone) => {
        console.log('App.js: Phone login called with:', phone);
        
        // Send OTP (simulated for development)
        const result = await SimpleOTPService.sendOTP(phone);
        
        if (result.success) {
          console.log('App.js: OTP sent successfully');
          setShowLogin(false);
          setShowOTP(true);
        } else {
          console.log('App.js: OTP send failed:', result.error);
          Alert.alert('OTP Send Failed', result.error);
        }
      }} 
      onSignUp={() => { setShowLogin(false); setShowSignup(true); }} 
    />;
  }

  if (showSignup) {
    return <SignupScreen 
      onBack={() => { setShowSignup(false); setShowLogin(true); }} 
      onSignup={(userData) => {
        console.log('App.js: onSignup called, logging in user');
        handleLogin({ email: userData.email, name: userData.name, uid: `user_${Date.now()}` });
      }} 
      onLogin={() => { setShowSignup(false); setShowLogin(true); }} 
    />;
  }

  if (showOTP) {
    return <RealOTPScreen 
      onBack={() => { 
        console.log('OTP Back button pressed');
        setShowOTP(false); 
        setShowLogin(true); 
      }} 
      onVerify={async (otpCode) => {
        console.log('App.js: Verifying OTP:', otpCode);
        
        const result = await SimpleOTPService.verifyOTP('+91 6307813602', otpCode);
        
        if (result.success) {
          console.log('App.js: OTP verified successfully');
          handleLogin(result.user);
        } else {
          console.log('App.js: OTP verification failed:', result.error);
          Alert.alert('Verification Failed', result.error);
        }
      }} 
      phoneNumber="+91 6307813602"
      onResendSuccess={() => {
        console.log('App.js: OTP resent successfully');
      }}
    />;
  }

  return (
    <>
      <StatusBar hidden />
      <LinearGradient colors={['#4A148C', '#000000']} style={styles.container}>
        <View style={styles.matrixContainer}>
          {matrixAnims.map((anim, index) => (
            <Animated.View key={index} style={[styles.matrixColumn, {
              left: `${(index * 7)}%`,
              transform: [{
                translateY: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-100, 800]
                })
              }]
            }]}>
              <Text style={styles.matrixText}>♪♫♪♫♪</Text>
            </Animated.View>
          ))}
        </View>
        <Animated.View style={[styles.logoContainer, {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: slideAnim },
            { rotate: rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }
          ]
        }]}>
          <View style={styles.glowContainer}>
            <Animated.View style={[styles.glowRing, { transform: [{ scale: pulseAnim }] }]} />
            <Animated.View style={{ transform: [{ scale: pulseAnim }, { translateY: bounceAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] }}>
              <Image source={require('./KrivyX Logo.png')} style={styles.logo} />
            </Animated.View>
          </View>
        </Animated.View>
        
        <View style={styles.titleContainer}>
          {'KrivyX'.split('').map((letter, index) => (
            <Animated.Text key={index} style={[styles.titleLetter, {
              opacity: textAnims[index],
              transform: [{
                translateY: textAnims[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0]
                })
              }, {
                scale: textAnims[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1]
                })
              }]
            }]}>
              {letter}
            </Animated.Text>
          ))}
        </View>
        
        <Animated.View style={[styles.progressContainer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <View style={styles.divider} />
          <Animated.View style={[styles.progressBar, {
            transform: [{ scaleX: progressAnim }]
          }]} />
        </Animated.View>
        
        <Animated.Text style={[styles.subtitle, {
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
            { scale: beatAnim }
          ]
        }]}>Feel The Beat</Animated.Text>
        
        <Animated.Text style={[styles.loading, {
          opacity: fadeAnim
        }]}>Tuning your experience...</Animated.Text>
        
        <Animated.Text style={[styles.finalText, {
          opacity: finalTextAnim,
          transform: [{
            translateY: finalTextAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0]
            })
          }]
        }]}>Let's Begin!</Animated.Text>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { marginBottom: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' },
  glowContainer: { position: 'relative', justifyContent: 'center', alignItems: 'center' },
  glowRing: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)', backgroundColor: 'rgba(255,255,255,0.05)' },
  logo: { width: 160, height: 160, resizeMode: 'contain', shadowColor: '#FFFFFF', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 20 },
  titleContainer: { flexDirection: 'row', marginBottom: 15 },
  titleLetter: { fontSize: 38, fontWeight: '900', color: '#FFFFFF', letterSpacing: 2, textShadowColor: 'rgba(255,255,255,0.8)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 15 },
  progressContainer: { width: 180, height: 3, marginBottom: 25 },
  divider: { width: 180, height: 3, backgroundColor: '#FFFFFF', borderRadius: 2 },
  progressBar: { width: 180, height: 3, backgroundColor: '#00FF88', position: 'absolute', transformOrigin: 'left', borderRadius: 2, shadowColor: '#00FF88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 8 },
  subtitle: { fontSize: 18, fontWeight: '600', color: '#E0E0E0', letterSpacing: 1, marginBottom: 60, textShadowColor: 'rgba(224,224,224,0.8)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 12 },
  loading: { fontSize: 16, fontWeight: '500', color: '#AAAAAA', position: 'absolute', bottom: 100, letterSpacing: 0.5 },
  finalText: { fontSize: 20, fontWeight: '800', color: '#00FF88', position: 'absolute', bottom: 60, letterSpacing: 1, textShadowColor: '#00FF88', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 15 },
  matrixContainer: { position: 'absolute', width: '100%', height: '100%', opacity: 0.3 },
  matrixColumn: { position: 'absolute', width: 20 },
  matrixText: { fontSize: 12, color: '#00FF88', lineHeight: 16, opacity: 0.6 }
});

export default App;