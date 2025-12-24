import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

const VibeEffect = () => {
  const particles = useRef([]).current;
  const waves = useRef([]).current;
  const beats = useRef([]).current;
  const streaks = useRef([]).current;
  const orbs = useRef([]).current;

  useEffect(() => {
    // Create floating particles
    for (let i = 0; i < 20; i++) {
      particles.push({
        id: i,
        x: new Animated.Value(Math.random() * width),
        y: new Animated.Value(Math.random() * height),
        scale: new Animated.Value(0.3 + Math.random() * 0.5),
        opacity: new Animated.Value(0.2 + Math.random() * 0.3),
        rotate: new Animated.Value(0),
      });
    }

    // Create wave effects
    for (let i = 0; i < 6; i++) {
      waves.push({
        id: i,
        scale: new Animated.Value(0),
        opacity: new Animated.Value(0.4),
        x: Math.random() * width,
        y: Math.random() * height,
      });
    }

    // Create beat pulses
    for (let i = 0; i < 8; i++) {
      beats.push({
        id: i,
        scale: new Animated.Value(1),
        opacity: new Animated.Value(0.3),
        x: Math.random() * width,
        y: Math.random() * height,
      });
    }

    // Create light streaks
    for (let i = 0; i < 6; i++) {
      streaks.push({
        id: i,
        x: new Animated.Value(-100),
        y: Math.random() * height,
        opacity: new Animated.Value(0),
        scale: new Animated.Value(1),
      });
    }

    // Create floating orbs
    for (let i = 0; i < 4; i++) {
      orbs.push({
        id: i,
        x: new Animated.Value(Math.random() * width),
        y: new Animated.Value(Math.random() * height),
        scale: new Animated.Value(0.8 + Math.random() * 0.4),
        opacity: new Animated.Value(0.1 + Math.random() * 0.2),
        pulse: new Animated.Value(1),
      });
    }

    // Animate particles
    particles.forEach((particle, index) => {
      const floatAnimation = () => {
        Animated.parallel([
          Animated.timing(particle.x, {
            toValue: Math.random() * width,
            duration: 12000 + Math.random() * 8000,
            useNativeDriver: true,
          }),
          Animated.timing(particle.y, {
            toValue: Math.random() * height,
            duration: 10000 + Math.random() * 10000,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.timing(particle.rotate, {
              toValue: 1,
              duration: 15000 + Math.random() * 10000,
              useNativeDriver: true,
            })
          ),
        ]).start(() => floatAnimation());
      };
      setTimeout(floatAnimation, index * 300);
    });

    // Animate waves
    waves.forEach((wave, index) => {
      const waveAnimation = () => {
        Animated.sequence([
          Animated.timing(wave.scale, {
            toValue: 4 + Math.random() * 3,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(wave.opacity, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]).start(() => {
          wave.scale.setValue(0);
          wave.opacity.setValue(0.4);
          setTimeout(waveAnimation, Math.random() * 4000);
        });
      };
      setTimeout(waveAnimation, index * 800);
    });

    // Animate beats
    beats.forEach((beat, index) => {
      const beatAnimation = () => {
        Animated.sequence([
          Animated.timing(beat.scale, {
            toValue: 2.2,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(beat.scale, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setTimeout(beatAnimation, 1000 + Math.random() * 2000);
        });
      };
      setTimeout(beatAnimation, index * 150);
    });

    // Animate light streaks
    streaks.forEach((streak, index) => {
      const streakAnimation = () => {
        streak.x.setValue(-100);
        streak.opacity.setValue(0.6);
        Animated.parallel([
          Animated.timing(streak.x, {
            toValue: width + 100,
            duration: 2000 + Math.random() * 1000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(streak.opacity, {
              toValue: 0.8,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(streak.opacity, {
              toValue: 0,
              duration: 1700,
              useNativeDriver: true,
            }),
          ]),
        ]).start(() => {
          setTimeout(streakAnimation, Math.random() * 5000);
        });
      };
      setTimeout(streakAnimation, index * 1000);
    });

    // Animate orbs
    orbs.forEach((orb, index) => {
      const orbFloat = () => {
        Animated.parallel([
          Animated.timing(orb.x, {
            toValue: Math.random() * width,
            duration: 15000 + Math.random() * 10000,
            useNativeDriver: true,
          }),
          Animated.timing(orb.y, {
            toValue: Math.random() * height,
            duration: 12000 + Math.random() * 8000,
            useNativeDriver: true,
          }),
        ]).start(() => orbFloat());
      };
      
      const orbPulse = () => {
        Animated.sequence([
          Animated.timing(orb.pulse, {
            toValue: 1.3,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(orb.pulse, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]).start(() => orbPulse());
      };
      
      setTimeout(orbFloat, index * 500);
      setTimeout(orbPulse, index * 700);
    });
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Floating Orbs */}
      {orbs.map((orb) => (
        <Animated.View
          key={`orb-${orb.id}`}
          style={[
            styles.orb,
            {
              transform: [
                { translateX: orb.x },
                { translateY: orb.y },
                { scale: orb.scale },
                { scale: orb.pulse },
              ],
              opacity: orb.opacity,
            },
          ]}
        />
      ))}
      
      {/* Light Streaks */}
      {streaks.map((streak) => (
        <Animated.View
          key={`streak-${streak.id}`}
          style={[
            styles.streak,
            {
              top: streak.y,
              transform: [
                { translateX: streak.x },
                { scale: streak.scale },
              ],
              opacity: streak.opacity,
            },
          ]}
        />
      ))}
      
      {/* Floating Particles */}
      {particles.map((particle) => (
        <Animated.View
          key={`particle-${particle.id}`}
          style={[
            styles.particle,
            {
              transform: [
                { translateX: particle.x },
                { translateY: particle.y },
                { scale: particle.scale },
                {
                  rotate: particle.rotate.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
              opacity: particle.opacity,
            },
          ]}
        />
      ))}
      
      {/* Wave Effects */}
      {waves.map((wave) => (
        <Animated.View
          key={`wave-${wave.id}`}
          style={[
            styles.wave,
            {
              left: wave.x,
              top: wave.y,
              transform: [{ scale: wave.scale }],
              opacity: wave.opacity,
            },
          ]}
        />
      ))}
      
      {/* Beat Pulses */}
      {beats.map((beat) => (
        <Animated.View
          key={`beat-${beat.id}`}
          style={[
            styles.beat,
            {
              left: beat.x,
              top: beat.y,
              transform: [{ scale: beat.scale }],
              opacity: beat.opacity,
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  particle: {
    position: 'absolute',
    width: 6,
    height: 6,
    backgroundColor: '#1DB954',
    borderRadius: 3,
    shadowColor: '#1DB954',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 3,
  },
  wave: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: 'rgba(29, 185, 84, 0.2)',
    marginLeft: -25,
    marginTop: -25,
  },
  beat: {
    position: 'absolute',
    width: 16,
    height: 16,
    backgroundColor: 'rgba(138, 43, 226, 0.3)',
    borderRadius: 8,
    marginLeft: -8,
    marginTop: -8,
  },
  streak: {
    position: 'absolute',
    width: 80,
    height: 2,
    backgroundColor: 'rgba(255, 215, 0, 0.6)',
    borderRadius: 1,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  orb: {
    position: 'absolute',
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255, 20, 147, 0.15)',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 20, 147, 0.3)',
    shadowColor: '#FF1493',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
});

export default VibeEffect;