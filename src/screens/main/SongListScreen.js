import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const SongListScreen = ({ onBack, songs, title, searchQuery }) => {
  const [sortBy, setSortBy] = useState('relevance');

  const getSortedSongs = () => {
    let sorted = [...songs];
    switch (sortBy) {
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'artist':
        return sorted.sort((a, b) => a.artist.localeCompare(b.artist));
      case 'duration':
        return sorted.sort((a, b) => a.duration.localeCompare(b.duration));
      default:
        return sorted;
    }
  };

  const SongItem = ({ item, index }) => (
    <TouchableOpacity style={styles.songItem}>
      <View style={styles.songNumber}>
        <Text style={styles.numberText}>{index + 1}</Text>
      </View>
      <View style={styles.songInfo}>
        <Text style={styles.songTitle}>{item.title}</Text>
        <Text style={styles.songSubtitle}>{item.artist} • {item.album}</Text>
        <Text style={styles.songMeta}>{item.duration} • {item.language}</Text>
      </View>
      <TouchableOpacity style={styles.playButton}>
        <Text style={styles.playIcon}>▶</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuButton}>
        <Text style={styles.menuIcon}>⋮</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{title}</Text>
            {searchQuery && (
              <Text style={styles.headerSubtitle}>Results for "{searchQuery}"</Text>
            )}
            <Text style={styles.songCount}>{songs.length} songs</Text>
          </View>
        </View>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          {['relevance', 'title', 'artist', 'duration'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.sortOption, sortBy === option && styles.activeSortOption]}
              onPress={() => setSortBy(option)}
            >
              <Text style={[styles.sortText, sortBy === option && styles.activeSortText]}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Play All Button */}
        <TouchableOpacity style={styles.playAllButton}>
          <Text style={styles.playAllIcon}>▶</Text>
          <Text style={styles.playAllText}>Play All</Text>
        </TouchableOpacity>

        {/* Songs List */}
        <FlatList
          data={getSortedSongs()}
          renderItem={({ item, index }) => <SongItem item={item} index={index} />}
          keyExtractor={(item) => item.id.toString()}
          style={styles.songsList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />

        {/* Mini Player */}
        <View style={styles.miniPlayer}>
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
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20 },
  backButton: { marginRight: 15 },
  backIcon: { fontSize: 24, color: '#FFFFFF' },
  headerInfo: { flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#1DB954', marginBottom: 3 },
  songCount: { fontSize: 14, color: '#888' },
  sortContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  sortLabel: { fontSize: 14, color: '#FFFFFF', marginRight: 15 },
  sortOption: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15, marginRight: 8, backgroundColor: 'rgba(255,255,255,0.1)' },
  activeSortOption: { backgroundColor: '#1DB954' },
  sortText: { fontSize: 12, color: '#888' },
  activeSortText: { color: '#FFFFFF', fontWeight: '600' },
  playAllButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1DB954', marginHorizontal: 20, paddingVertical: 15, borderRadius: 25, justifyContent: 'center', marginBottom: 20 },
  playAllIcon: { fontSize: 16, color: '#FFFFFF', marginRight: 8 },
  playAllText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  songsList: { flex: 1, paddingHorizontal: 20 },
  songItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  songNumber: { width: 30, alignItems: 'center', marginRight: 15 },
  numberText: { fontSize: 16, color: '#888', fontWeight: '600' },
  songInfo: { flex: 1 },
  songTitle: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', marginBottom: 3 },
  songSubtitle: { fontSize: 14, color: '#CCCCCC', marginBottom: 2 },
  songMeta: { fontSize: 12, color: '#888' },
  playButton: { marginRight: 10, padding: 8 },
  playIcon: { fontSize: 14, color: '#1DB954' },
  menuButton: { padding: 8 },
  menuIcon: { fontSize: 16, color: '#888' },
  miniPlayer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 20, marginBottom: 10, borderRadius: 15, padding: 15 },
  miniPlayerIcon: { fontSize: 20, marginRight: 10 },
  miniPlayerInfo: { flex: 1 },
  miniPlayerSong: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' },
  miniPlayerArtist: { fontSize: 12, color: '#CCCCCC' },
  miniPlayerControls: { flexDirection: 'row', alignItems: 'center' },
  controlIcon: { fontSize: 18, color: '#FFFFFF', marginLeft: 15 }
});

export default SongListScreen;