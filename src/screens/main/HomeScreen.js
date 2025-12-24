import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import AuthService from '../../services/AuthService';
import { MusicAPI } from '../../services/MusicAPI';
import VibeEffect from '../../components/RainEffect';

const { width } = Dimensions.get('window');

const HomeScreen = ({ onBack, onSearch }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [userName, setUserName] = useState('User');
  const [userLanguages, setUserLanguages] = useState([]);
  const [userArtists, setUserArtists] = useState([]);
  const [artistImages, setArtistImages] = useState({});

  useEffect(() => {
    const updateTime = () => {
      const hour = new Date().getHours();
      if (hour < 12) setCurrentTime('Good Morning');
      else if (hour < 17) setCurrentTime('Good Afternoon');
      else setCurrentTime('Good Evening');
    };
    updateTime();
    
    // Get user data and preferences
    const getUserData = async () => {
      try {
        const userData = await AuthService.getUserData();
        if (userData && userData.name) {
          setUserName(userData.name);
        } else if (userData && userData.email) {
          setUserName(userData.email.split('@')[0]);
        }
        
        const setupData = await AuthService.getSetupData();
        if (setupData) {
          setUserLanguages(setupData.languages || []);
          setUserArtists(setupData.artists || []);
          // Fetch artist images
          fetchArtistImages(setupData.artists || []);
        }
      } catch (error) {
        console.log('Error getting user data:', error);
      }
    };
    getUserData();
  }, []);

  const fetchArtistImages = async (artists) => {
    const artistNames = {
      arijit: 'Arijit Singh', shreya: 'Shreya Ghoshal', weeknd: 'The Weeknd',
      taylor: 'Taylor Swift', sidhu: 'Sidhu Moose Wala', diljit: 'Diljit Dosanjh',
      rahat: 'Rahat Fateh Ali Khan', armaan: 'Armaan Malik', drake: 'Drake',
      billie: 'Billie Eilish', karan: 'Karan Aujla', guru: 'Guru Randhawa',
      rahman: 'A.R. Rahman', anirudh: 'Anirudh Ravichander'
    };
    
    const imagePromises = artists.map(async (artistId) => {
      const artistName = artistNames[artistId];
      if (!artistName) return { id: artistId, image: null };
      
      try {
        const results = await MusicAPI.searchArtists(artistName, 1);
        if (results.length > 0 && results[0].image) {
          return { id: artistId, image: results[0].image };
        }
      } catch (error) {
        console.log(`Failed to fetch image for ${artistName}`);
      }
      return { id: artistId, image: null };
    });
    
    const imageResults = await Promise.all(imagePromises);
    const imageMap = {};
    imageResults.forEach(result => {
      imageMap[result.id] = result.image;
    });
    setArtistImages(imageMap);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getLanguageBasedContent = () => {
    const languageContent = {
      hindi: { icon: '🇮🇳', name: 'Hindi Hits', color: '#FF6B35' },
      english: { icon: '🇺🇸', name: 'English Pop', color: '#1DB954' },
      punjabi: { icon: '🎵', name: 'Punjabi Beats', color: '#FFD700' },
      tamil: { icon: '🎬', name: 'Tamil Cinema', color: '#FF1744' },
      telugu: { icon: '🎭', name: 'Telugu Hits', color: '#9C27B0' }
    };
    return userLanguages.map(lang => languageContent[lang]).filter(Boolean);
  };

  const QuickAccessCard = ({ icon, title, subtitle, color = '#1DB954' }) => (
    <TouchableOpacity style={[styles.quickCard, { backgroundColor: color }]}>
      <Text style={styles.quickIcon}>{icon}</Text>
      <Text style={styles.quickTitle}>{title}</Text>
      <Text style={styles.quickSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );

  const SectionCard = ({ icon, title, subtitle }) => (
    <TouchableOpacity style={styles.sectionCard}>
      <Text style={styles.sectionIcon}>{icon}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );

  const ArtistCard = ({ name, followers }) => (
    <TouchableOpacity style={styles.artistCard}>
      <View style={styles.artistAvatar}>
        <Text style={styles.artistIcon}>👤</Text>
      </View>
      <Text style={styles.artistName}>{name}</Text>
      <Text style={styles.artistFollowers}>{followers}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        <VibeEffect />
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          <Text style={styles.greeting}>{currentTime}, {userName}</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationIcon}>
              <Text style={styles.bellIcon}>🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.avatar}>
              <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView 
          style={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#1DB954" />}
          showsVerticalScrollIndicator={false}
        >
          {/* Quick Access */}
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Quick Access</Text>
            <View style={styles.quickGrid}>
              <QuickAccessCard icon="💜" title="Liked Songs" subtitle="150 songs" color="#8B5CF6" />
              <QuickAccessCard icon="📅" title="Daily Mix" subtitle="Your Vibe" color="#1DB954" />
              {getLanguageBasedContent().slice(0, 2).map((content, index) => (
                <QuickAccessCard 
                  key={index}
                  icon={content.icon} 
                  title={content.name} 
                  subtitle="Top Hits" 
                  color={content.color} 
                />
              ))}
            </View>
          </View>

          {/* Your Artists */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Your Favorite Artists</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {userArtists.slice(0, 6).map((artistId, index) => {
                const artistNames = {
                  arijit: 'Arijit Singh', shreya: 'Shreya Ghoshal', weeknd: 'The Weeknd',
                  taylor: 'Taylor Swift', sidhu: 'Sidhu Moose Wala', diljit: 'Diljit Dosanjh',
                  rahat: 'Rahat Fateh Ali Khan', armaan: 'Armaan Malik', drake: 'Drake',
                  billie: 'Billie Eilish', karan: 'Karan Aujla', guru: 'Guru Randhawa',
                  rahman: 'A.R. Rahman', anirudh: 'Anirudh Ravichander'
                };
                return (
                  <TouchableOpacity key={index} style={styles.artistCard}>
                    {artistImages[artistId] ? (
                      <Image 
                        source={{ uri: artistImages[artistId] }} 
                        style={styles.artistImage}
                      />
                    ) : (
                      <View style={styles.artistAvatar}>
                        <Text style={styles.artistIcon}>👤</Text>
                      </View>
                    )}
                    <Text style={styles.artistName}>{artistNames[artistId] || 'Artist'}</Text>
                    <Text style={styles.artistFollowers}>Top Songs</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Your Languages */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Your Languages</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {getLanguageBasedContent().map((content, index) => (
                <SectionCard 
                  key={index}
                  icon={content.icon} 
                  title={content.name} 
                  subtitle="Trending" 
                />
              ))}
            </ScrollView>
          </View>

          {/* Top Charts */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Top Charts</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              <SectionCard icon="🏆" title="Top 50 USA" subtitle="Weekly" />
              <SectionCard icon="🌎" title="Global Hits" subtitle="Trending" />
              <SectionCard icon="📈" title="Viral 50" subtitle="Rising" />
              <SectionCard icon="🎼" title="New Releases" subtitle="Fresh" />
            </ScrollView>
          </View>

          {/* Made For You */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Made For You</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              <SectionCard icon="🌊" title={`${userName}'s Mix`} subtitle="Your Taste" />
              <SectionCard icon="🎵" title="Discover Weekly" subtitle="New Music" />
              <SectionCard icon="🎧" title="Focus Flow" subtitle="Productive" />
              <SectionCard icon="🎤" title="Party Mix" subtitle="Upbeat" />
            </ScrollView>
          </View>

          {/* New Releases */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>New Releases</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              <SectionCard icon="🆕" title="Album 1" subtitle="2024" />
              <SectionCard icon="🆕" title="Album 2" subtitle="2024" />
              <SectionCard icon="🆕" title="Album 3" subtitle="2024" />
              <SectionCard icon="🆕" title="Album 4" subtitle="2024" />
            </ScrollView>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Mini Player */}
        <View style={styles.miniPlayer}>
          <View style={styles.miniPlayerContent}>
            <Text style={styles.miniPlayerIcon}>🎵</Text>
            <View style={styles.miniPlayerInfo}>
              <Text style={styles.miniPlayerSong}>Song Playing</Text>
              <Text style={styles.miniPlayerArtist}>Artist Name</Text>
            </View>
            <View style={styles.miniPlayerControls}>
              <TouchableOpacity><Text style={styles.controlIcon}>❤</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.controlIcon}>▶</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.controlIcon}>⋮</Text></TouchableOpacity>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={styles.progress} />
          </View>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIconActive}>🏠</Text>
            <Text style={styles.navTextActive}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={onSearch}>
            <Text style={styles.navIcon}>🔍</Text>
            <Text style={styles.navText}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📚</Text>
            <Text style={styles.navText}>Library</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20 },
  menuIcon: { fontSize: 24, color: '#FFFFFF', marginRight: 15 },
  greeting: { flex: 1, fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  notificationIcon: { marginRight: 15 },
  bellIcon: { fontSize: 20 },
  avatar: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: '#1DB954', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold' },
  content: { flex: 1, paddingHorizontal: 20 },
  section: { marginBottom: 25 },
  sectionHeader: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  seeAll: { fontSize: 14, color: '#1DB954', fontWeight: '600' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quickCard: { width: (width - 50) / 2, height: 80, borderRadius: 15, padding: 15, marginBottom: 10, justifyContent: 'center' },
  quickIcon: { fontSize: 20, marginBottom: 5 },
  quickTitle: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 },
  quickSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  horizontalScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  sectionCard: { width: 120, marginRight: 15, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 15, alignItems: 'center' },
  sectionIcon: { fontSize: 30, marginBottom: 8 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 4 },
  sectionSubtitle: { fontSize: 10, color: '#CCCCCC', textAlign: 'center' },
  artistCard: { width: 100, marginRight: 15, alignItems: 'center' },
  artistImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 8 },
  artistAvatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  artistIcon: { fontSize: 30 },
  artistName: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 2 },
  artistFollowers: { fontSize: 10, color: '#CCCCCC', textAlign: 'center' },
  miniPlayer: { backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 20, marginBottom: 10, borderRadius: 15, padding: 15 },
  miniPlayerContent: { flexDirection: 'row', alignItems: 'center' },
  miniPlayerIcon: { fontSize: 20, marginRight: 10 },
  miniPlayerInfo: { flex: 1 },
  miniPlayerSong: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' },
  miniPlayerArtist: { fontSize: 12, color: '#CCCCCC' },
  miniPlayerControls: { flexDirection: 'row', alignItems: 'center' },
  controlIcon: { fontSize: 18, color: '#FFFFFF', marginLeft: 15 },
  progressBar: { height: 3, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 1.5, marginTop: 10 },
  progress: { width: '30%', height: '100%', backgroundColor: '#1DB954', borderRadius: 1.5 },
  bottomNav: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.9)', paddingVertical: 10, paddingHorizontal: 20 },
  navItem: { flex: 1, alignItems: 'center' },
  navIcon: { fontSize: 20, color: '#888888', marginBottom: 4 },
  navIconActive: { fontSize: 20, color: '#1DB954', marginBottom: 4 },
  navText: { fontSize: 10, color: '#888888' },
  navTextActive: { fontSize: 10, color: '#1DB954', fontWeight: '600' }
});

export default HomeScreen;