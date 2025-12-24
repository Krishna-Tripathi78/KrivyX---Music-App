import React, { useState, useRef, useEffect } from 'react';
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { MusicAPI } from './MusicAPI';

const ArtistSelectionScreen = ({ selectedLanguages, onNext }) => {
  const [selectedArtists, setSelectedArtists] = useState([]);
  const [artistImages, setArtistImages] = useState({});
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const artistsByLanguage = {
    hindi: [
      { id: 'arijit', name: 'Arijit Singh', followers: '45M', genre: 'Bollywood' },
      { id: 'shreya', name: 'Shreya Ghoshal', followers: '32M', genre: 'Playback' },
      { id: 'rahat', name: 'Rahat Fateh Ali Khan', followers: '28M', genre: 'Sufi' },
      { id: 'armaan', name: 'Armaan Malik', followers: '25M', genre: 'Pop' }
    ],
    english: [
      { id: 'weeknd', name: 'The Weeknd', followers: '85M', genre: 'R&B' },
      { id: 'taylor', name: 'Taylor Swift', followers: '90M', genre: 'Pop' },
      { id: 'drake', name: 'Drake', followers: '75M', genre: 'Hip-Hop' },
      { id: 'billie', name: 'Billie Eilish', followers: '65M', genre: 'Alternative' }
    ],
    punjabi: [
      { id: 'sidhu', name: 'Sidhu Moose Wala', followers: '15M', genre: 'Punjabi Hip-Hop' },
      { id: 'diljit', name: 'Diljit Dosanjh', followers: '12M', genre: 'Punjabi Pop' },
      { id: 'karan', name: 'Karan Aujla', followers: '8M', genre: 'Punjabi Rap' },
      { id: 'guru', name: 'Guru Randhawa', followers: '10M', genre: 'Punjabi Pop' }
    ],
    tamil: [
      { id: 'rahman', name: 'A.R. Rahman', followers: '20M', genre: 'Film Music' },
      { id: 'anirudh', name: 'Anirudh Ravichander', followers: '18M', genre: 'Film Music' },
      { id: 'harris', name: 'Harris Jayaraj', followers: '12M', genre: 'Film Music' },
      { id: 'yuvan', name: 'Yuvan Shankar Raja', followers: '15M', genre: 'Film Music' }
    ]
  };

  const getTopArtists = () => {
    let allArtists = [];
    selectedLanguages.forEach(lang => {
      if (artistsByLanguage[lang]) {
        allArtists = [...allArtists, ...artistsByLanguage[lang]];
      }
    });
    return allArtists.sort((a, b) => 
      parseInt(b.followers.replace('M', '')) - parseInt(a.followers.replace('M', ''))
    );
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();
    
    // Fetch artist images
    fetchArtistImages();
  }, []);
  
  const fetchArtistImages = async () => {
    const topArtists = getTopArtists();
    const imagePromises = topArtists.map(async (artist) => {
      try {
        const results = await MusicAPI.searchArtists(artist.name, 1);
        if (results.length > 0 && results[0].image) {
          return { id: artist.id, image: results[0].image };
        }
      } catch (error) {
        console.log(`Failed to fetch image for ${artist.name}`);
      }
      return { id: artist.id, image: null };
    });
    
    const imageResults = await Promise.all(imagePromises);
    const imageMap = {};
    imageResults.forEach(result => {
      imageMap[result.id] = result.image;
    });
    setArtistImages(imageMap);
  };

  const toggleArtist = (artistId) => {
    setSelectedArtists(prev => 
      prev.includes(artistId) 
        ? prev.filter(id => id !== artistId)
        : [...prev, artistId]
    );
  };

  const handleContinue = () => {
    if (selectedArtists.length >= 3) {
      onNext(selectedArtists);
    }
  };

  const topArtists = getTopArtists();

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        <Animated.View style={[styles.header, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          <Text style={styles.title}>Choose Your Artists</Text>
          <Text style={styles.subtitle}>Select at least 3 artists you love</Text>
        </Animated.View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View style={[styles.artistGrid, {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }]}>
            {topArtists.map((artist) => (
              <TouchableOpacity
                key={artist.id}
                style={[
                  styles.artistCard,
                  selectedArtists.includes(artist.id) && styles.selectedCard
                ]}
                onPress={() => toggleArtist(artist.id)}
              >
                {artistImages[artist.id] ? (
                  <Image 
                    source={{ uri: artistImages[artist.id] }} 
                    style={styles.artistImage}
                  />
                ) : (
                  <View style={styles.artistAvatar}>
                    <Text style={styles.artistInitial}>
                      {artist.name.charAt(0)}
                    </Text>
                  </View>
                )}
                <Text style={[
                  styles.artistName,
                  selectedArtists.includes(artist.id) && styles.selectedText
                ]}>
                  {artist.name}
                </Text>
                <Text style={styles.artistFollowers}>{artist.followers} followers</Text>
                <Text style={styles.artistGenre}>{artist.genre}</Text>
                {selectedArtists.includes(artist.id) && (
                  <View style={styles.checkmarkContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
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
            {selectedArtists.length} artist{selectedArtists.length !== 1 ? 's' : ''} selected
            {selectedArtists.length < 3 && ` (${3 - selectedArtists.length} more needed)`}
          </Text>
          <TouchableOpacity
            style={[
              styles.continueButton,
              selectedArtists.length < 3 && styles.buttonDisabled
            ]}
            onPress={handleContinue}
            disabled={selectedArtists.length < 3}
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
  artistGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  artistCard: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative'
  },
  selectedCard: { borderColor: '#1DB954', backgroundColor: 'rgba(29,185,84,0.2)' },
  artistImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10
  },
  artistAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1DB954',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  artistInitial: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  artistName: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', textAlign: 'center', marginBottom: 5 },
  selectedText: { color: '#1DB954', fontWeight: 'bold' },
  artistFollowers: { fontSize: 12, color: '#CCCCCC', textAlign: 'center', marginBottom: 3 },
  artistGenre: { fontSize: 11, color: '#888888', textAlign: 'center' },
  checkmarkContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#1DB954',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center'
  },
  checkmark: { fontSize: 14, color: '#FFFFFF', fontWeight: 'bold' },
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

export default ArtistSelectionScreen;