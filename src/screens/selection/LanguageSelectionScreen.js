import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const LanguageSelectionScreen = ({ onNext }) => {
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const languages = [
    { id: 'hindi', name: 'Hindi', flag: '🇮🇳', color: '#FF6B35' },
    { id: 'english', name: 'English', flag: '🇺🇸', color: '#1DB954' },
    { id: 'punjabi', name: 'Punjabi', flag: '🇮🇳', color: '#FFD700' },
    { id: 'tamil', name: 'Tamil', flag: '🇮🇳', color: '#FF1744' },
    { id: 'telugu', name: 'Telugu', flag: '🇮🇳', color: '#9C27B0' },
    { id: 'bengali', name: 'Bengali', flag: '🇮🇳', color: '#00BCD4' },
    { id: 'marathi', name: 'Marathi', flag: '🇮🇳', color: '#FF9800' },
    { id: 'gujarati', name: 'Gujarati', flag: '🇮🇳', color: '#4CAF50' },
    { id: 'kannada', name: 'Kannada', flag: '🇮🇳', color: '#E91E63' },
    { id: 'malayalam', name: 'Malayalam', flag: '🇮🇳', color: '#3F51B5' },
    { id: 'spanish', name: 'Spanish', flag: '🇪🇸', color: '#F44336' },
    { id: 'french', name: 'French', flag: '🇫🇷', color: '#2196F3' }
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();
  }, []);

  const toggleLanguage = (languageId) => {
    setSelectedLanguages(prev => 
      prev.includes(languageId) 
        ? prev.filter(id => id !== languageId)
        : [...prev, languageId]
    );
  };

  const handleContinue = () => {
    if (selectedLanguages.length > 0) {
      onNext(selectedLanguages);
    }
  };

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        <Animated.View style={[styles.header, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <Text style={styles.title}>Choose Your Languages</Text>
          <Text style={styles.subtitle}>Select languages you want to listen to</Text>
        </Animated.View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View style={[styles.languageGrid, {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }]}>
            {languages.map((language) => (
              <TouchableOpacity
                key={language.id}
                style={[
                  styles.languageCard,
                  selectedLanguages.includes(language.id) && [
                    styles.selectedCard,
                    { backgroundColor: language.color }
                  ]
                ]}
                onPress={() => toggleLanguage(language.id)}
              >
                <Text style={styles.languageFlag}>{language.flag}</Text>
                <Text style={[
                  styles.languageName,
                  selectedLanguages.includes(language.id) && styles.selectedText
                ]}>
                  {language.name}
                </Text>
                {selectedLanguages.includes(language.id) && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </Animated.View>
        </ScrollView>

        <Animated.View style={[styles.footer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <Text style={styles.selectedCount}>
            {selectedLanguages.length} language{selectedLanguages.length !== 1 ? 's' : ''} selected
          </Text>
          <TouchableOpacity
            style={[
              styles.continueButton,
              selectedLanguages.length === 0 && styles.buttonDisabled
            ]}
            onPress={handleContinue}
            disabled={selectedLanguages.length === 0}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 30, paddingTop: 60, paddingBottom: 30, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#CCCCCC', textAlign: 'center' },
  content: { flex: 1, paddingHorizontal: 20 },
  languageGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  languageCard: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent'
  },
  selectedCard: { borderColor: '#FFFFFF' },
  languageFlag: { fontSize: 30, marginBottom: 10 },
  languageName: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', textAlign: 'center' },
  selectedText: { color: '#FFFFFF', fontWeight: 'bold' },
  checkmark: { fontSize: 20, color: '#FFFFFF', marginTop: 5 },
  footer: { paddingHorizontal: 30, paddingBottom: 40 },
  selectedCount: { fontSize: 14, color: '#CCCCCC', textAlign: 'center', marginBottom: 20 },
  continueButton: {
    backgroundColor: '#1DB954',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center'
  },
  buttonDisabled: { backgroundColor: '#666666' },
  continueText: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' }
});

export default LanguageSelectionScreen;