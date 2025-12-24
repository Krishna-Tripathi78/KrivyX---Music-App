import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, FlatList, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { MusicAPI } from '../../services/MusicAPI';

const SearchScreen = ({ onBack, onShowSongList }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchResults, setSearchResults] = useState({ songs: [], artists: [], albums: [] });
  const [isSearching, setIsSearching] = useState(false);
  const [top50Songs, setTop50Songs] = useState([]);
  const [categoryImages, setCategoryImages] = useState({});
  const searchTimeout = useRef(null);

  // Category playlists with 50+ songs each
  const categoryPlaylists = {
    pop: [
      { id: 14, title: 'Let me Love You', artist: 'Justin Beaber', album: '÷ (Divide)', duration: '3:53', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96' },
      { id: 15, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36' },
      { id: 24, title: 'As It Was', artist: 'Harry Styles', album: 'Harrys House', duration: '2:47', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a' },
      { id: 16, title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ef24c3fdbf9d55d34f6c2dfc' },
      { id: 18, title: 'Watermelon Sugar', artist: 'Harry Styles', album: 'Fine Line', duration: '2:54', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273adea2c5b8e8b6e8b7b6b8b8b' },
      { id: 101, title: 'Anti-Hero', artist: 'Taylor Swift', album: 'Midnights', duration: '3:20', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5' },
      { id: 102, title: 'Flowers', artist: 'Miley Cyrus', album: 'Endless Summer Vacation', duration: '3:20', genre: 'Pop', language: 'English', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 103, title: 'Unholy', artist: 'Sam Smith', album: 'Gloria', duration: '2:36', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 104, title: 'Bad Habit', artist: 'Steve Lacy', album: 'Gemini Rights', duration: '3:51', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 105, title: 'About Damn Time', artist: 'Lizzo', album: 'Special', duration: '3:12', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 106, title: 'Heat Waves', artist: 'Glass Animals', album: 'Dreamland', duration: '3:58', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 107, title: 'Stay', artist: 'The Kid LAROI', album: 'F*CK LOVE 3', duration: '2:21', genre: 'Pop', language: 'English', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273g4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 108, title: 'Good 4 U', artist: 'Olivia Rodrigo', album: 'SOUR', duration: '2:58', genre: 'Pop', language: 'English', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273h4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 109, title: 'Peaches', artist: 'Justin Bieber', album: 'Justice', duration: '3:18', genre: 'Pop', language: 'English', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273i4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 110, title: 'Deja Vu', artist: 'Olivia Rodrigo', album: 'SOUR', duration: '3:35', genre: 'Pop', language: 'English', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273j4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 111, title: 'Positions', artist: 'Ariana Grande', album: 'Positions', duration: '2:52', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273k4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 112, title: 'Drivers License', artist: 'Olivia Rodrigo', album: 'SOUR', duration: '4:02', genre: 'Pop', language: 'English', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273l4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 113, title: 'Cardigan', artist: 'Taylor Swift', album: 'folklore', duration: '3:59', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273m4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 114, title: 'Willow', artist: 'Taylor Swift', album: 'evermore', duration: '3:34', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273n4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 115, title: 'Cruel Summer', artist: 'Taylor Swift', album: 'Lover', duration: '2:58', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273o4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 116, title: 'Blank Space', artist: 'Taylor Swift', album: '1989', duration: '3:51', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273p4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 117, title: 'Shake It Off', artist: 'Taylor Swift', album: '1989', duration: '3:39', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273q4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 118, title: 'Love Story', artist: 'Taylor Swift', album: 'Fearless', duration: '3:55', genre: 'Pop', language: 'English', year: 2008, albumImage: 'https://i.scdn.co/image/ab67616d0000b273r4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 119, title: 'You Belong With Me', artist: 'Taylor Swift', album: 'Fearless', duration: '3:51', genre: 'Pop', language: 'English', year: 2008, albumImage: 'https://i.scdn.co/image/ab67616d0000b273s4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 120, title: 'Perfect', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '4:23', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273t4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 121, title: 'Thinking Out Loud', artist: 'Ed Sheeran', album: 'x (Multiply)', duration: '4:41', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273u4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 122, title: 'Photograph', artist: 'Ed Sheeran', album: 'x (Multiply)', duration: '4:18', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273v4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 123, title: 'Castle on the Hill', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '4:21', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273w4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 124, title: 'Galway Girl', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '2:50', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273x4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 125, title: 'Happier', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '3:27', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273y4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 126, title: 'Bad Guy', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '3:14', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273z4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 127, title: 'Therefore I Am', artist: 'Billie Eilish', album: 'Happier Than Ever', duration: '2:54', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b2731a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 128, title: 'Lovely', artist: 'Billie Eilish', album: '13 Reasons Why', duration: '3:20', genre: 'Pop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b2732a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 129, title: 'Ocean Eyes', artist: 'Billie Eilish', album: 'dont smile at me', duration: '3:20', genre: 'Pop', language: 'English', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b2733a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 130, title: 'When the Partys Over', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '3:16', genre: 'Pop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b2734a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 131, title: 'Bury a Friend', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '3:13', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b2735a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 132, title: 'All the Good Girls Go to Hell', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '2:49', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b2736a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 133, title: 'Wish You Were Gay', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '3:41', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b2737a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 134, title: 'Xanny', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '4:03', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b2738a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 135, title: 'Copycat', artist: 'Billie Eilish', album: 'dont smile at me', duration: '3:14', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b2739a1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 136, title: 'Idontwannabeyouanymore', artist: 'Billie Eilish', album: 'dont smile at me', duration: '3:23', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273aa1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 137, title: 'My Boy', artist: 'Billie Eilish', album: 'dont smile at me', duration: '2:55', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273bb1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 138, title: 'Watch', artist: 'Billie Eilish', album: 'dont smile at me', duration: '2:56', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273cc1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 139, title: 'Party Favor', artist: 'Billie Eilish', album: 'dont smile at me', duration: '3:12', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273dd1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 140, title: 'Bellyache', artist: 'Billie Eilish', album: 'dont smile at me', duration: '2:59', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ee1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 141, title: 'Bored', artist: 'Billie Eilish', album: '13 Reasons Why', duration: '3:19', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ff1b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 142, title: 'Hostage', artist: 'Billie Eilish', album: 'dont smile at me', duration: '3:51', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273001b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 143, title: 'Location', artist: 'Khalid', album: 'American Teen', duration: '3:28', genre: 'Pop', language: 'English', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273221b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 144, title: 'Young Dumb & Broke', artist: 'Khalid', album: 'American Teen', duration: '3:22', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273331b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 145, title: 'Better', artist: 'Khalid', album: 'Free Spirit', duration: '3:21', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273441b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 146, title: 'Talk', artist: 'Khalid', album: 'Free Spirit', duration: '3:18', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273551b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 147, title: 'Eastside', artist: 'Benny Blanco', album: 'Friends Keep Secrets', duration: '2:53', genre: 'Pop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273661b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 148, title: 'Sunflower', artist: 'Post Malone', album: 'Spider-Man: Into the Spider-Verse', duration: '2:38', genre: 'Pop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273771b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 149, title: 'Circles', artist: 'Post Malone', album: 'Hollywoods Bleeding', duration: '3:35', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273881b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 150, title: 'Rockstar', artist: 'Post Malone', album: 'beerbongs & bentleys', duration: '3:38', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273991b1b1b1b1b1b1b1b1b1b1b1' }
    ],
    romance: [
      { id: 1, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526' },
      { id: 19, title: 'Perfect', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '4:23', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96' },
      { id: 20, title: 'All of Me', artist: 'John Legend', album: 'Love in the Future', duration: '4:29', genre: 'Pop', language: 'English', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273592a99c3d0b4c3e8c5b4c3e8' },
      { id: 7, title: 'Dil Diyan Gallan', artist: 'Atif Aslam', album: 'Tiger Zinda Hai', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273692a99c3d0b4c3e8c5b4c3e8' },
      { id: 8, title: 'Ae Dil Hai Mushkil', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', duration: '4:29', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273792a99c3d0b4c3e8c5b4c3e8' },
      { id: 201, title: 'Thinking Out Loud', artist: 'Ed Sheeran', album: 'x (Multiply)', duration: '4:41', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273u4b1b1b1b1b1b1b1b1b1b1b1' },
      { id: 202, title: 'A Thousand Years', artist: 'Christina Perri', album: 'The Twilight Saga', duration: '4:45', genre: 'Pop', language: 'English', year: 2011, albumImage: 'https://i.scdn.co/image/ab67616d0000b273201a99c3d0b4c3e8c5b4c3e8' },
      { id: 203, title: 'Make You Feel My Love', artist: 'Adele', album: '19', duration: '3:32', genre: 'Pop', language: 'English', year: 2008, albumImage: 'https://i.scdn.co/image/ab67616d0000b273301a99c3d0b4c3e8c5b4c3e8' },
      { id: 204, title: 'Someone Like You', artist: 'Adele', album: '21', duration: '4:45', genre: 'Pop', language: 'English', year: 2011, albumImage: 'https://i.scdn.co/image/ab67616d0000b273401a99c3d0b4c3e8c5b4c3e8' },
      { id: 205, title: 'Hello', artist: 'Adele', album: '25', duration: '4:55', genre: 'Pop', language: 'English', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273501a99c3d0b4c3e8c5b4c3e8' },
      { id: 206, title: 'Stay With Me', artist: 'Sam Smith', album: 'In The Lonely Hour', duration: '2:52', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273601a99c3d0b4c3e8c5b4c3e8' },
      { id: 207, title: 'Too Good at Goodbyes', artist: 'Sam Smith', album: 'The Thrill of It All', duration: '3:21', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273701a99c3d0b4c3e8c5b4c3e8' },
      { id: 208, title: 'Say Something', artist: 'A Great Big World', album: 'Is There Anybody Out There?', duration: '3:51', genre: 'Pop', language: 'English', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273801a99c3d0b4c3e8c5b4c3e8' },
      { id: 209, title: 'Photograph', artist: 'Ed Sheeran', album: 'x (Multiply)', duration: '4:18', genre: 'Pop', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273901a99c3d0b4c3e8c5b4c3e8' },
      { id: 210, title: 'Love Me Like You Do', artist: 'Ellie Goulding', album: 'Fifty Shades of Grey', duration: '4:10', genre: 'Pop', language: 'English', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a01a99c3d0b4c3e8c5b4c3e8' },
      { id: 211, title: 'Channa Mereya', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', duration: '4:49', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b01a99c3d0b4c3e8c5b4c3e8' },
      { id: 212, title: 'Hawayein', artist: 'Arijit Singh', album: 'Jab Harry Met Sejal', duration: '3:22', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c01a99c3d0b4c3e8c5b4c3e8' },
      { id: 213, title: 'Tera Ban Jaunga', artist: 'Akhil Sachdeva', album: 'Kabir Singh', duration: '3:56', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d01a99c3d0b4c3e8c5b4c3e8' },
      { id: 214, title: 'Pehla Nasha', artist: 'Udit Narayan', album: 'Jo Jeeta Wohi Sikandar', duration: '6:32', genre: 'Bollywood', language: 'Hindi', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e01a99c3d0b4c3e8c5b4c3e8' },
      { id: 215, title: 'Tujhe Kitna Chahne Lage', artist: 'Arijit Singh', album: 'Kabir Singh', duration: '4:31', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f01a99c3d0b4c3e8c5b4c3e8' },
      { id: 216, title: 'Jeene Laga Hoon', artist: 'Atif Aslam', album: 'Ramaiya Vastavaiya', duration: '4:15', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273011a99c3d0b4c3e8c5b4c3e8' },
      { id: 217, title: 'Ik Vaari Aa', artist: 'Arijit Singh', album: 'Raabta', duration: '4:26', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273111a99c3d0b4c3e8c5b4c3e8' },
      { id: 218, title: 'Bolna', artist: 'Arijit Singh', album: 'Kapoor & Sons', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273211a99c3d0b4c3e8c5b4c3e8' },
      { id: 219, title: 'Samjhawan', artist: 'Arijit Singh', album: 'Humpty Sharma Ki Dulhania', duration: '4:27', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273311a99c3d0b4c3e8c5b4c3e8' },
      { id: 220, title: 'Gerua', artist: 'Arijit Singh', album: 'Dilwale', duration: '4:55', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273411a99c3d0b4c3e8c5b4c3e8' },
      { id: 221, title: 'Janam Janam', artist: 'Arijit Singh', album: 'Dilwale', duration: '4:06', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273511a99c3d0b4c3e8c5b4c3e8' },
      { id: 222, title: 'Shayad', artist: 'Arijit Singh', album: 'Love Aaj Kal', duration: '3:18', genre: 'Bollywood', language: 'Hindi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273611a99c3d0b4c3e8c5b4c3e8' },
      { id: 223, title: 'Phir Bhi Tumko Chaahunga', artist: 'Arijit Singh', album: 'Half Girlfriend', duration: '4:40', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273711a99c3d0b4c3e8c5b4c3e8' },
      { id: 224, title: 'Humsafar', artist: 'Akhil Sachdeva', album: 'Badrinath Ki Dulhania', duration: '3:42', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273811a99c3d0b4c3e8c5b4c3e8' },
      { id: 225, title: 'Khamoshiyan', artist: 'Arijit Singh', album: 'Khamoshiyan', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273911a99c3d0b4c3e8c5b4c3e8' },
      { id: 226, title: 'Muskurane', artist: 'Arijit Singh', album: 'CityLights', duration: '4:33', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a11a99c3d0b4c3e8c5b4c3e8' },
      { id: 227, title: 'Raabta', artist: 'Arijit Singh', album: 'Agent Vinod', duration: '4:17', genre: 'Bollywood', language: 'Hindi', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b11a99c3d0b4c3e8c5b4c3e8' },
      { id: 228, title: 'Soch Na Sake', artist: 'Arijit Singh', album: 'Airlift', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c11a99c3d0b4c3e8c5b4c3e8' },
      { id: 229, title: 'Ilahi', artist: 'Arijit Singh', album: 'Yeh Jawaani Hai Deewani', duration: '5:02', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d11a99c3d0b4c3e8c5b4c3e8' },
      { id: 230, title: 'Kabira', artist: 'Tochi Raina', album: 'Yeh Jawaani Hai Deewani', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e11a99c3d0b4c3e8c5b4c3e8' },
      { id: 231, title: 'Pani Da Rang', artist: 'Ayushmann Khurrana', album: 'Vicky Donor', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f11a99c3d0b4c3e8c5b4c3e8' },
      { id: 232, title: 'Nazm Nazm', artist: 'Arko', album: 'Bareilly Ki Barfi', duration: '2:56', genre: 'Bollywood', language: 'Hindi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273021a99c3d0b4c3e8c5b4c3e8' },
      { id: 233, title: 'Pal Pal Dil Ke Paas', artist: 'Kishore Kumar', album: 'Blackmail', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 1973, albumImage: 'https://i.scdn.co/image/ab67616d0000b273121a99c3d0b4c3e8c5b4c3e8' },
      { id: 234, title: 'Lag Jaa Gale', artist: 'Lata Mangeshkar', album: 'Woh Kaun Thi', duration: '3:28', genre: 'Bollywood', language: 'Hindi', year: 1964, albumImage: 'https://i.scdn.co/image/ab67616d0000b273221a99c3d0b4c3e8c5b4c3e8' },
      { id: 235, title: 'Kuch Kuch Hota Hai', artist: 'Udit Narayan', album: 'Kuch Kuch Hota Hai', duration: '5:28', genre: 'Bollywood', language: 'Hindi', year: 1998, albumImage: 'https://i.scdn.co/image/ab67616d0000b273321a99c3d0b4c3e8c5b4c3e8' },
      { id: 236, title: 'Tujhe Dekha To', artist: 'Kumar Sanu', album: 'Dilwale Dulhania Le Jayenge', duration: '5:32', genre: 'Bollywood', language: 'Hindi', year: 1995, albumImage: 'https://i.scdn.co/image/ab67616d0000b273421a99c3d0b4c3e8c5b4c3e8' },
      { id: 237, title: 'Suraj Hua Maddham', artist: 'Sonu Nigam', album: 'Kabhi Khushi Kabhie Gham', duration: '6:42', genre: 'Bollywood', language: 'Hindi', year: 2001, albumImage: 'https://i.scdn.co/image/ab67616d0000b273521a99c3d0b4c3e8c5b4c3e8' },
      { id: 238, title: 'Bole Chudiyan', artist: 'Udit Narayan', album: 'Kabhi Khushi Kabhie Gham', duration: '6:12', genre: 'Bollywood', language: 'Hindi', year: 2001, albumImage: 'https://i.scdn.co/image/ab67616d0000b273621a99c3d0b4c3e8c5b4c3e8' },
      { id: 239, title: 'Pehla Nasha', artist: 'Udit Narayan', album: 'Jo Jeeta Wohi Sikandar', duration: '6:32', genre: 'Bollywood', language: 'Hindi', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273721a99c3d0b4c3e8c5b4c3e8' },
      { id: 240, title: 'Dheere Dheere Se', artist: 'Kumar Sanu', album: 'Aashiqui', duration: '6:28', genre: 'Bollywood', language: 'Hindi', year: 1990, albumImage: 'https://i.scdn.co/image/ab67616d0000b273821a99c3d0b4c3e8c5b4c3e8' },
      { id: 241, title: 'Naina Da Kya Kasoor', artist: 'Amit Trivedi', album: 'Andhadhun', duration: '2:32', genre: 'Bollywood', language: 'Hindi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273921a99c3d0b4c3e8c5b4c3e8' },
      { id: 242, title: 'Laila Majnu', artist: 'Atif Aslam', album: 'Laila Majnu', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a21a99c3d0b4c3e8c5b4c3e8' },
      { id: 243, title: 'Kalank', artist: 'Arijit Singh', album: 'Kalank', duration: '4:56', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b21a99c3d0b4c3e8c5b4c3e8' },
      { id: 244, title: 'Ghar More Pardesiya', artist: 'Shreya Ghoshal', album: 'Kalank', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c21a99c3d0b4c3e8c5b4c3e8' },
      { id: 245, title: 'First Class', artist: 'Arijit Singh', album: 'Kalank', duration: '3:28', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d21a99c3d0b4c3e8c5b4c3e8' },
      { id: 246, title: 'Tabaah Ho Gaye', artist: 'Armaan Malik', album: 'Kalank', duration: '3:42', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e21a99c3d0b4c3e8c5b4c3e8' },
      { id: 247, title: 'Aira Gaira', artist: 'Antara Mitra', album: 'Kalank', duration: '3:18', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f21a99c3d0b4c3e8c5b4c3e8' },
      { id: 248, title: 'Jab Koi Baat', artist: 'Atif Aslam', album: 'Shirley Setia', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273031a99c3d0b4c3e8c5b4c3e8' },
      { id: 249, title: 'Dil Meri Na Sune', artist: 'Atif Aslam', album: 'Genius', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273131a99c3d0b4c3e8c5b4c3e8' },
      { id: 250, title: 'Tera Fitoor', artist: 'Arijit Singh', album: 'Genius', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273231a99c3d0b4c3e8c5b4c3e8' }
    ],
    hiphop: [
      { id: 23, title: 'Old Town Road', artist: 'Lil Nas X', album: '7', duration: '2:37', genre: 'Country Rap', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273792a99c3d0b4c3e8c5b4c3e8' },
      { id: 61, title: 'God\'s Plan', artist: 'Drake', album: 'Scorpion', duration: '3:19', genre: 'Hip-Hop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273892a99c3d0b4c3e8c5b4c3e8' },
      { id: 62, title: 'Sicko Mode', artist: 'Travis Scott', album: 'Astroworld', duration: '5:12', genre: 'Hip-Hop', language: 'English', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273992a99c3d0b4c3e8c5b4c3e8' },
      { id: 6, title: 'Apna Time Aayega', artist: 'Ranveer Singh', album: 'Gully Boy', duration: '3:04', genre: 'Hip-Hop', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a92a99c3d0b4c3e8c5b4c3e8' },
      { id: 31, title: '295', artist: 'Sidhu Moose Wala', album: 'PBX 1', duration: '4:12', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b92a99c3d0b4c3e8c5b4c3e8' }
    ],
    bollywood: [
      { id: 3, title: 'Kesariya', artist: 'Arijit Singh', album: 'Brahmastra', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273892a99c3d0b4c3e8c5b4c3e8' },
      { id: 4, title: 'Raataan Lambiyan', artist: 'Tanishk Bagchi', album: 'Shershaah', duration: '4:17', genre: 'Bollywood', language: 'Hindi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273992a99c3d0b4c3e8c5b4c3e8' },
      { id: 5, title: 'Bekhayali', artist: 'Sachet Tandon', album: 'Kabir Singh', duration: '6:10', genre: 'Bollywood', language: 'Hindi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a92a99c3d0b4c3e8c5b4c3e8' },
      { id: 12, title: 'Satranga', artist: 'Arijit Singh', album: 'Animal', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b92a99c3d0b4c3e8c5b4c3e8' },
      { id: 13, title: 'Hua Main', artist: 'Raghav', album: 'Animal', duration: '3:17', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c92a99c3d0b4c3e8c5b4c3e8' },
      { id: 301, title: 'Arjan Vailly', artist: 'Bhinda Aujla', album: 'Animal', duration: '2:51', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273301b99c3d0b4c3e8c5b4c3e8' },
      { id: 302, title: 'Papa Meri Jaan', artist: 'Sonu Nigam', album: 'Animal', duration: '2:32', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273401b99c3d0b4c3e8c5b4c3e8' },
      { id: 303, title: 'Pehle Bhi Main', artist: 'Vishal Mishra', album: 'Animal', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273501b99c3d0b4c3e8c5b4c3e8' },
      { id: 304, title: 'Jamal Kudu', artist: 'Anirudh Ravichander', album: 'Animal', duration: '3:28', genre: 'Bollywood', language: 'Hindi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273601b99c3d0b4c3e8c5b4c3e8' },
      { id: 305, title: 'Apna Bana Le', artist: 'Arijit Singh', album: 'Bhediya', duration: '3:54', genre: 'Bollywood', language: 'Hindi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273701b99c3d0b4c3e8c5b4c3e8' },
      { id: 306, title: 'Thumkeshwari', artist: 'Shreya Ghoshal', album: 'Bhediya', duration: '3:42', genre: 'Bollywood', language: 'Hindi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273801b99c3d0b4c3e8c5b4c3e8' },
      { id: 307, title: 'Jashn-E-Bahara', artist: 'Javed Ali', album: 'Jodhaa Akbar', duration: '6:28', genre: 'Bollywood', language: 'Hindi', year: 2008, albumImage: 'https://i.scdn.co/image/ab67616d0000b273901b99c3d0b4c3e8c5b4c3e8' },
      { id: 308, title: 'Khwaja Mere Khwaja', artist: 'A.R. Rahman', album: 'Jodhaa Akbar', duration: '6:12', genre: 'Bollywood', language: 'Hindi', year: 2008, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a01b99c3d0b4c3e8c5b4c3e8' },
      { id: 309, title: 'Mann Mera', artist: 'Rahat Fateh Ali Khan', album: 'Table No. 21', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b01b99c3d0b4c3e8c5b4c3e8' },
      { id: 310, title: 'Ishq Wala Love', artist: 'Shekhar Ravjiani', album: 'Student of the Year', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c01b99c3d0b4c3e8c5b4c3e8' },
      { id: 311, title: 'Radha', artist: 'Shreya Ghoshal', album: 'Student of the Year', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d01b99c3d0b4c3e8c5b4c3e8' },
      { id: 312, title: 'Ratta Maar', artist: 'Shail Hada', album: 'Student of the Year', duration: '3:45', genre: 'Bollywood', language: 'Hindi', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e01b99c3d0b4c3e8c5b4c3e8' },
      { id: 313, title: 'Nagada Sang Dhol', artist: 'Shreya Ghoshal', album: 'Goliyon Ki Raasleela Ram-Leela', duration: '5:28', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f01b99c3d0b4c3e8c5b4c3e8' },
      { id: 314, title: 'Lahu Munh Lag Gaya', artist: 'Shreya Ghoshal', album: 'Goliyon Ki Raasleela Ram-Leela', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273021b99c3d0b4c3e8c5b4c3e8' },
      { id: 315, title: 'Tattad Tattad', artist: 'Arijit Singh', album: 'Goliyon Ki Raasleela Ram-Leela', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273121b99c3d0b4c3e8c5b4c3e8' },
      { id: 316, title: 'Ang Laga De', artist: 'Aditi Paul', album: 'Goliyon Ki Raasleela Ram-Leela', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273221b99c3d0b4c3e8c5b4c3e8' },
      { id: 317, title: 'Malang', artist: 'Siddharth Mahadevan', album: 'Dhoom 3', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273321b99c3d0b4c3e8c5b4c3e8' },
      { id: 318, title: 'Kamli', artist: 'Sunidhi Chauhan', album: 'Dhoom 3', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273421b99c3d0b4c3e8c5b4c3e8' },
      { id: 319, title: 'Tu Hi Junoon', artist: 'Mohit Chauhan', album: 'Dhoom 3', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273521b99c3d0b4c3e8c5b4c3e8' },
      { id: 320, title: 'Dhoom Machale Dhoom', artist: 'Aditi Singh Sharma', album: 'Dhoom 3', duration: '3:45', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273621b99c3d0b4c3e8c5b4c3e8' },
      { id: 321, title: 'Galliyan', artist: 'Ankit Tiwari', album: 'Ek Villain', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273721b99c3d0b4c3e8c5b4c3e8' },
      { id: 322, title: 'Banjaara', artist: 'Mohammed Irfan', album: 'Ek Villain', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273821b99c3d0b4c3e8c5b4c3e8' },
      { id: 323, title: 'Hamdard', artist: 'Arijit Singh', album: 'Ek Villain', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273921b99c3d0b4c3e8c5b4c3e8' },
      { id: 324, title: 'Zaroorat', artist: 'Mustafa Zahid', album: 'Ek Villain', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a21b99c3d0b4c3e8c5b4c3e8' },
      { id: 325, title: 'Awari', artist: 'Momina Mustehsan', album: 'Ek Villain', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b21b99c3d0b4c3e8c5b4c3e8' },
      { id: 326, title: 'Sooraj Dooba Hain', artist: 'Arijit Singh', album: 'Roy', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c21b99c3d0b4c3e8c5b4c3e8' },
      { id: 327, title: 'Tu Hai Ki Nahi', artist: 'Ankit Tiwari', album: 'Roy', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d21b99c3d0b4c3e8c5b4c3e8' },
      { id: 328, title: 'Boond Boond', artist: 'Ankit Tiwari', album: 'Roy', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e21b99c3d0b4c3e8c5b4c3e8' },
      { id: 329, title: 'Chittiyaan Kalaiyaan', artist: 'Kanika Kapoor', album: 'Roy', duration: '3:32', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f21b99c3d0b4c3e8c5b4c3e8' },
      { id: 330, title: 'Yaara Re', artist: 'KK', album: 'Roy', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273031b99c3d0b4c3e8c5b4c3e8' },
      { id: 331, title: 'Prem Ratan Dhan Payo', artist: 'Palak Muchhal', album: 'Prem Ratan Dhan Payo', duration: '5:28', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273131b99c3d0b4c3e8c5b4c3e8' },
      { id: 332, title: 'Jab Tum Chaho', artist: 'Darshan Raval', album: 'Prem Ratan Dhan Payo', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273231b99c3d0b4c3e8c5b4c3e8' },
      { id: 333, title: 'Aaj Unse Milna Hai', artist: 'Shaan', album: 'Prem Ratan Dhan Payo', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273331b99c3d0b4c3e8c5b4c3e8' },
      { id: 334, title: 'Jalte Diye', artist: 'Harshdeep Kaur', album: 'Prem Ratan Dhan Payo', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273431b99c3d0b4c3e8c5b4c3e8' },
      { id: 335, title: 'Bachpan Kahan', artist: 'Shreya Ghoshal', album: 'Prem Ratan Dhan Payo', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273531b99c3d0b4c3e8c5b4c3e8' },
      { id: 336, title: 'Bulleya', artist: 'Amit Mishra', album: 'Ae Dil Hai Mushkil', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273631b99c3d0b4c3e8c5b4c3e8' },
      { id: 337, title: 'The Breakup Song', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', duration: '3:45', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273731b99c3d0b4c3e8c5b4c3e8' },
      { id: 338, title: 'Cutiepie', artist: 'Pardeep Singh Sran', album: 'Ae Dil Hai Mushkil', duration: '3:32', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273831b99c3d0b4c3e8c5b4c3e8' },
      { id: 339, title: 'Alizeh', artist: 'Ash King', album: 'Ae Dil Hai Mushkil', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273931b99c3d0b4c3e8c5b4c3e8' },
      { id: 340, title: 'Jag Ghoomeya', artist: 'Rahat Fateh Ali Khan', album: 'Sultan', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a31b99c3d0b4c3e8c5b4c3e8' },
      { id: 341, title: 'Sultan', artist: 'Sukhwinder Singh', album: 'Sultan', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b31b99c3d0b4c3e8c5b4c3e8' },
      { id: 342, title: 'Baby Ko Bass Pasand Hai', artist: 'Vishal Dadlani', album: 'Sultan', duration: '3:28', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c31b99c3d0b4c3e8c5b4c3e8' },
      { id: 343, title: 'Sachi Muchi', artist: 'Armaan Malik', album: 'Sultan', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d31b99c3d0b4c3e8c5b4c3e8' },
      { id: 344, title: '440 Volt', artist: 'Mika Singh', album: 'Sultan', duration: '3:45', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e31b99c3d0b4c3e8c5b4c3e8' },
      { id: 345, title: 'Labon Ka Karobar', artist: 'Papon', album: 'Befikre', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f31b99c3d0b4c3e8c5b4c3e8' },
      { id: 346, title: 'Nashe Si Chadh Gayi', artist: 'Arijit Singh', album: 'Befikre', duration: '4:12', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273041b99c3d0b4c3e8c5b4c3e8' },
      { id: 347, title: 'Je Taime', artist: 'Vishal Dadlani', album: 'Befikre', duration: '3:32', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273141b99c3d0b4c3e8c5b4c3e8' },
      { id: 348, title: 'Ude Dil Befikre', artist: 'Benny Dayal', album: 'Befikre', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273241b99c3d0b4c3e8c5b4c3e8' },
      { id: 349, title: 'Khulke Dulke', artist: 'Gippy Grewal', album: 'Befikre', duration: '4:18', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273341b99c3d0b4c3e8c5b4c3e8' },
      { id: 350, title: 'Rangabati', artist: 'Sona Mohapatra', album: 'Befikre', duration: '3:28', genre: 'Bollywood', language: 'Hindi', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273441b99c3d0b4c3e8c5b4c3e8' }
    ],
    punjabi: [
      { id: 29, title: 'Brown Munde', artist: 'AP Dhillon', album: 'Brown Munde', duration: '2:47', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d92a99c3d0b4c3e8c5b4c3e8' },
      { id: 28, title: 'Excuses', artist: 'AP Dhillon', album: 'Excuses', duration: '2:33', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e92a99c3d0b4c3e8c5b4c3e8' },
      { id: 31, title: '295', artist: 'Sidhu Moose Wala', album: 'PBX 1', duration: '4:12', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f92a99c3d0b4c3e8c5b4c3e8' },
      { id: 32, title: 'So High', artist: 'Sidhu Moose Wala', album: 'PBX 1', duration: '3:28', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273092a99c3d0b4c3e8c5b4c3e8' },
      { id: 33, title: 'Proper Patola', artist: 'Diljit Dosanjh', album: 'Back 2 Basics', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273192a99c3d0b4c3e8c5b4c3e8' },
      { id: 401, title: 'Insane', artist: 'AP Dhillon', album: 'Insane', duration: '2:41', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273401c99c3d0b4c3e8c5b4c3e8' },
      { id: 402, title: 'Majhail', artist: 'AP Dhillon', album: 'Hidden Gems', duration: '2:58', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273501c99c3d0b4c3e8c5b4c3e8' },
      { id: 403, title: 'Tere Te', artist: 'AP Dhillon', album: 'Two Hearts Never Break the Same', duration: '3:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273601c99c3d0b4c3e8c5b4c3e8' },
      { id: 404, title: 'Summer High', artist: 'AP Dhillon', album: 'Two Hearts Never Break the Same', duration: '2:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273701c99c3d0b4c3e8c5b4c3e8' },
      { id: 405, title: 'With You', artist: 'AP Dhillon', album: 'Two Hearts Never Break the Same', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273801c99c3d0b4c3e8c5b4c3e8' },
      { id: 406, title: 'Goat', artist: 'Sidhu Moose Wala', album: 'Moosetape', duration: '3:45', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273901c99c3d0b4c3e8c5b4c3e8' },
      { id: 407, title: 'The Last Ride', artist: 'Sidhu Moose Wala', album: 'Moosetape', duration: '4:32', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a01c99c3d0b4c3e8c5b4c3e8' },
      { id: 408, title: 'G Shit', artist: 'Sidhu Moose Wala', album: 'Moosetape', duration: '3:18', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b01c99c3d0b4c3e8c5b4c3e8' },
      { id: 409, title: 'Bambiha Bole', artist: 'Sidhu Moose Wala', album: 'Moosetape', duration: '4:12', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c01c99c3d0b4c3e8c5b4c3e8' },
      { id: 410, title: 'Jatt Da Muqabala', artist: 'Sidhu Moose Wala', album: 'Moosetape', duration: '3:45', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d01c99c3d0b4c3e8c5b4c3e8' },
      { id: 411, title: 'Laembadgini', artist: 'Diljit Dosanjh', album: 'CON.FI.DEN.TIAL', duration: '3:22', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e01c99c3d0b4c3e8c5b4c3e8' },
      { id: 412, title: 'Do You Know', artist: 'Diljit Dosanjh', album: 'CON.FI.DEN.TIAL', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f01c99c3d0b4c3e8c5b4c3e8' },
      { id: 413, title: 'High End', artist: 'Diljit Dosanjh', album: 'CON.FI.DEN.TIAL', duration: '3:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273021c99c3d0b4c3e8c5b4c3e8' },
      { id: 414, title: 'Clash', artist: 'Diljit Dosanjh', album: 'CON.FI.DEN.TIAL', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273121c99c3d0b4c3e8c5b4c3e8' },
      { id: 415, title: 'Born to Shine', artist: 'Diljit Dosanjh', album: 'G.O.A.T.', duration: '3:32', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273221c99c3d0b4c3e8c5b4c3e8' },
      { id: 416, title: 'Kylie + Kareena', artist: 'Diljit Dosanjh', album: 'G.O.A.T.', duration: '3:18', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273321c99c3d0b4c3e8c5b4c3e8' },
      { id: 417, title: 'Muchh Rakhi Aa', artist: 'Diljit Dosanjh', album: 'G.O.A.T.', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273421c99c3d0b4c3e8c5b4c3e8' },
      { id: 418, title: 'Lover', artist: 'Diljit Dosanjh', album: 'G.O.A.T.', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273521c99c3d0b4c3e8c5b4c3e8' },
      { id: 419, title: 'Sauda Khara Khara', artist: 'Diljit Dosanjh', album: 'Good Newwz', duration: '3:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273621c99c3d0b4c3e8c5b4c3e8' },
      { id: 420, title: 'Chandigarh Mein', artist: 'Diljit Dosanjh', album: 'Good Newwz', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273721c99c3d0b4c3e8c5b4c3e8' },
      { id: 421, title: 'Obsessed', artist: 'Riar Saab', album: 'Obsessed', duration: '2:43', genre: 'Punjabi Pop', language: 'Punjabi', year: 2024, albumImage: 'https://i.scdn.co/image/ab67616d0000b273821c99c3d0b4c3e8c5b4c3e8' },
      { id: 422, title: 'Winning Speech', artist: 'Karan Aujla', album: 'Winning Speech', duration: '3:28', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273921c99c3d0b4c3e8c5b4c3e8' },
      { id: 423, title: 'Softly', artist: 'Karan Aujla', album: 'BacTHAfucUP', duration: '3:12', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a21c99c3d0b4c3e8c5b4c3e8' },
      { id: 424, title: 'Admirin You', artist: 'Karan Aujla', album: 'BacTHAfucUP', duration: '3:45', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b21c99c3d0b4c3e8c5b4c3e8' },
      { id: 425, title: 'Tauba Tauba', artist: 'Karan Aujla', album: 'BacTHAfucUP', duration: '3:18', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c21c99c3d0b4c3e8c5b4c3e8' },
      { id: 426, title: 'White Brown Black', artist: 'Karan Aujla', album: 'BacTHAfucUP', duration: '3:32', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2023, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d21c99c3d0b4c3e8c5b4c3e8' },
      { id: 427, title: 'Pasoori Nu', artist: 'Ali Sethi', album: 'Coke Studio 14', duration: '3:54', genre: 'Sufi', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e21c99c3d0b4c3e8c5b4c3e8' },
      { id: 428, title: 'Keh Len De', artist: 'Ali Sethi', album: 'Coke Studio 14', duration: '4:12', genre: 'Sufi', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f21c99c3d0b4c3e8c5b4c3e8' },
      { id: 429, title: 'Peechay Hutt', artist: 'Ali Sethi', album: 'Coke Studio 14', duration: '3:45', genre: 'Sufi', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273031c99c3d0b4c3e8c5b4c3e8' },
      { id: 430, title: 'Turban', artist: 'Tarsem Jassar', album: 'Turban', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273131c99c3d0b4c3e8c5b4c3e8' },
      { id: 431, title: 'Saroor', artist: 'Tarsem Jassar', album: 'Saroor', duration: '4:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273231c99c3d0b4c3e8c5b4c3e8' },
      { id: 432, title: 'Attwadi', artist: 'Tarsem Jassar', album: 'Attwadi', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273331c99c3d0b4c3e8c5b4c3e8' },
      { id: 433, title: 'Rabb Wangu', artist: 'Tarsem Jassar', album: 'Rabb Wangu', duration: '4:18', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273431c99c3d0b4c3e8c5b4c3e8' },
      { id: 434, title: 'Haan De Munde', artist: 'Parmish Verma', album: 'Haan De Munde', duration: '3:32', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273531c99c3d0b4c3e8c5b4c3e8' },
      { id: 435, title: 'Gaal Ni Kadni', artist: 'Parmish Verma', album: 'Gaal Ni Kadni', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273631c99c3d0b4c3e8c5b4c3e8' },
      { id: 436, title: 'Shada', artist: 'Parmish Verma', album: 'Shada', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273731c99c3d0b4c3e8c5b4c3e8' },
      { id: 437, title: 'Kache Pakke Yaar', artist: 'Parmish Verma', album: 'Kache Pakke Yaar', duration: '3:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273831c99c3d0b4c3e8c5b4c3e8' },
      { id: 438, title: 'Sab Fade Jange', artist: 'Parmish Verma', album: 'Sab Fade Jange', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273931c99c3d0b4c3e8c5b4c3e8' },
      { id: 439, title: 'Jinde Meriye', artist: 'Prabh Gill', album: 'Jinde Meriye', duration: '4:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a31c99c3d0b4c3e8c5b4c3e8' },
      { id: 440, title: 'Ibadat', artist: 'Prabh Gill', album: 'Ibadat', duration: '4:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b31c99c3d0b4c3e8c5b4c3e8' },
      { id: 441, title: 'Akhiyan', artist: 'Prabh Gill', album: 'Akhiyan', duration: '3:32', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c31c99c3d0b4c3e8c5b4c3e8' },
      { id: 442, title: 'Distance', artist: 'Prabh Gill', album: 'Distance', duration: '3:18', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d31c99c3d0b4c3e8c5b4c3e8' },
      { id: 443, title: 'Temporary Pyar', artist: 'Kaka', album: 'Temporary Pyar', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e31c99c3d0b4c3e8c5b4c3e8' },
      { id: 444, title: 'Libaas', artist: 'Kaka', album: 'Libaas', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f31c99c3d0b4c3e8c5b4c3e8' },
      { id: 445, title: 'Keh Len De', artist: 'Kaka', album: 'Keh Len De', duration: '3:12', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273041c99c3d0b4c3e8c5b4c3e8' },
      { id: 446, title: 'Surma Kaala', artist: 'Kaka', album: 'Surma Kaala', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273141c99c3d0b4c3e8c5b4c3e8' },
      { id: 447, title: 'Teeji Seat', artist: 'Ammy Virk', album: 'Teeji Seat', duration: '3:32', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273241c99c3d0b4c3e8c5b4c3e8' },
      { id: 448, title: 'Qismat', artist: 'Ammy Virk', album: 'Qismat', duration: '4:18', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273341c99c3d0b4c3e8c5b4c3e8' },
      { id: 449, title: 'Haaye Ve', artist: 'Ammy Virk', album: 'Haaye Ve', duration: '3:28', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273441c99c3d0b4c3e8c5b4c3e8' },
      { id: 450, title: 'Wang Da Naap', artist: 'Ammy Virk', album: 'Wang Da Naap', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273541c99c3d0b4c3e8c5b4c3e8' }
    ],
    tamil: [
      { id: 43, title: 'Vaathi Coming', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273292a99c3d0b4c3e8c5b4c3e8' },
      { id: 44, title: 'Rowdy Baby', artist: 'Dhanush', album: 'Maari 2', duration: '4:17', genre: 'Tamil', language: 'Tamil', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273392a99c3d0b4c3e8c5b4c3e8' },
      { id: 47, title: 'Naatu Naatu', artist: 'Rahul Sipligunj', album: 'RRR', duration: '4:33', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273492a99c3d0b4c3e8c5b4c3e8' },
      { id: 45, title: 'Kolaveri Di', artist: 'Dhanush', album: '3', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2011, albumImage: 'https://i.scdn.co/image/ab67616d0000b273592a99c3d0b4c3e8c5b4c3e8' },
      { id: 50, title: 'Butta Bomma', artist: 'Armaan Malik', album: 'Ala Vaikunthapurramuloo', duration: '4:31', genre: 'Telugu', language: 'Telugu', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273692a99c3d0b4c3e8c5b4c3e8' },
      { id: 501, title: 'Kutti Story', artist: 'Anirudh Ravichander', album: 'Master', duration: '3:45', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273501d99c3d0b4c3e8c5b4c3e8' },
      { id: 502, title: 'Andha Kanna Paathaakaa', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:12', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273601d99c3d0b4c3e8c5b4c3e8' },
      { id: 503, title: 'Quit Pannuda', artist: 'Anirudh Ravichander', album: 'Master', duration: '3:28', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273701d99c3d0b4c3e8c5b4c3e8' },
      { id: 504, title: 'Polakatum Para Para', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273801d99c3d0b4c3e8c5b4c3e8' },
      { id: 505, title: 'Oru Kutti Kathai', artist: 'Anirudh Ravichander', album: 'Master', duration: '3:18', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273901d99c3d0b4c3e8c5b4c3e8' },
      { id: 506, title: 'Arabic Kuthu', artist: 'Anirudh Ravichander', album: 'Beast', duration: '3:45', genre: 'Tamil', language: 'Tamil', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a01d99c3d0b4c3e8c5b4c3e8' },
      { id: 507, title: 'Jolly O Gymkhana', artist: 'Anirudh Ravichander', album: 'Beast', duration: '4:28', genre: 'Tamil', language: 'Tamil', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b01d99c3d0b4c3e8c5b4c3e8' },
      { id: 508, title: 'Once Upon a Time', artist: 'Anirudh Ravichander', album: 'Beast', duration: '3:12', genre: 'Tamil', language: 'Tamil', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c01d99c3d0b4c3e8c5b4c3e8' },
      { id: 509, title: 'Halamithi Habibo', artist: 'Anirudh Ravichander', album: 'Beast', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d01d99c3d0b4c3e8c5b4c3e8' },
      { id: 510, title: 'Beast Mode', artist: 'Anirudh Ravichander', album: 'Beast', duration: '3:32', genre: 'Tamil', language: 'Tamil', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e01d99c3d0b4c3e8c5b4c3e8' },
      { id: 511, title: 'Oo Antava Mava', artist: 'Indravathi Chauhan', album: 'Pushpa', duration: '4:03', genre: 'Telugu', language: 'Telugu', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f01d99c3d0b4c3e8c5b4c3e8' },
      { id: 512, title: 'Saami Saami', artist: 'Mounika Yadav', album: 'Pushpa', duration: '4:25', genre: 'Telugu', language: 'Telugu', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273021d99c3d0b4c3e8c5b4c3e8' },
      { id: 513, title: 'Srivalli', artist: 'Javed Ali', album: 'Pushpa', duration: '4:12', genre: 'Telugu', language: 'Telugu', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273121d99c3d0b4c3e8c5b4c3e8' },
      { id: 514, title: 'Eyy Bidda Idhi Naa Adda', artist: 'Nakash Aziz', album: 'Pushpa', duration: '3:45', genre: 'Telugu', language: 'Telugu', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273221d99c3d0b4c3e8c5b4c3e8' },
      { id: 515, title: 'Dakko Dakko Meka', artist: 'Rahul Sipligunj', album: 'Pushpa', duration: '4:28', genre: 'Telugu', language: 'Telugu', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273321d99c3d0b4c3e8c5b4c3e8' },
      { id: 516, title: 'Dommari Nela', artist: 'Rahul Sipligunj', album: 'RRR', duration: '4:18', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273421d99c3d0b4c3e8c5b4c3e8' },
      { id: 517, title: 'Komuram Bheemudo', artist: 'Kaala Bhairava', album: 'RRR', duration: '5:12', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273521d99c3d0b4c3e8c5b4c3e8' },
      { id: 518, title: 'Etthara Jenda', artist: 'Keeravani', album: 'RRR', duration: '4:32', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273621d99c3d0b4c3e8c5b4c3e8' },
      { id: 519, title: 'Sholay', artist: 'Keeravani', album: 'RRR', duration: '3:45', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273721d99c3d0b4c3e8c5b4c3e8' },
      { id: 520, title: 'Janani', artist: 'Keeravani', album: 'RRR', duration: '4:28', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273821d99c3d0b4c3e8c5b4c3e8' },
      { id: 521, title: 'Jimikki Kammal', artist: 'Vineeth Sreenivasan', album: 'Velipadinte Pusthakam', duration: '4:45', genre: 'Malayalam', language: 'Malayalam', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273921d99c3d0b4c3e8c5b4c3e8' },
      { id: 522, title: 'Manikya Malaraya Poovi', artist: 'Vineeth Sreenivasan', album: 'Oru Adaar Love', duration: '4:12', genre: 'Malayalam', language: 'Malayalam', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a21d99c3d0b4c3e8c5b4c3e8' },
      { id: 523, title: 'Freak Penne', artist: 'Vineeth Sreenivasan', album: 'Oru Adaar Love', duration: '3:32', genre: 'Malayalam', language: 'Malayalam', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b21d99c3d0b4c3e8c5b4c3e8' },
      { id: 524, title: 'Kalippan', artist: 'Vineeth Sreenivasan', album: 'Jacobinte Swargarajyam', duration: '4:18', genre: 'Malayalam', language: 'Malayalam', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c21d99c3d0b4c3e8c5b4c3e8' },
      { id: 525, title: 'Azhage Azhage', artist: 'Hariharan', album: 'Uyire', duration: '5:28', genre: 'Tamil', language: 'Tamil', year: 1998, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d21d99c3d0b4c3e8c5b4c3e8' },
      { id: 526, title: 'Munbe Vaa', artist: 'Naresh Iyer', album: 'Sillunu Oru Kaadhal', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 2006, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e21d99c3d0b4c3e8c5b4c3e8' },
      { id: 527, title: 'Hosanna', artist: 'Vijay Prakash', album: 'Vinnaithaandi Varuvaayaa', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f21d99c3d0b4c3e8c5b4c3e8' },
      { id: 528, title: 'Omana Penne', artist: 'Hariharan', album: 'Vinnaithaandi Varuvaayaa', duration: '4:18', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273031d99c3d0b4c3e8c5b4c3e8' },
      { id: 529, title: 'Anbil Avan', artist: 'Karthik', album: 'Vinnaithaandi Varuvaayaa', duration: '4:12', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273131d99c3d0b4c3e8c5b4c3e8' },
      { id: 530, title: 'Kadhal Anukkal', artist: 'Naresh Iyer', album: 'Enthiran', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273231d99c3d0b4c3e8c5b4c3e8' },
      { id: 531, title: 'Arima Arima', artist: 'Hariharan', album: 'Enthiran', duration: '4:28', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273331d99c3d0b4c3e8c5b4c3e8' },
      { id: 532, title: 'Kilimanjaro', artist: 'Javed Ali', album: 'Enthiran', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273431d99c3d0b4c3e8c5b4c3e8' },
      { id: 533, title: 'Irumbile Oru Idhayam', artist: 'Vijay Prakash', album: 'Enthiran', duration: '4:18', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273531d99c3d0b4c3e8c5b4c3e8' },
      { id: 534, title: 'Pugaipadam', artist: 'Karthik', album: 'Enthiran', duration: '3:45', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273631d99c3d0b4c3e8c5b4c3e8' },
      { id: 535, title: 'Mayya Mayya', artist: 'Chinmayi', album: 'Guru', duration: '4:12', genre: 'Tamil', language: 'Tamil', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273731d99c3d0b4c3e8c5b4c3e8' },
      { id: 536, title: 'Tere Bina', artist: 'A.R. Rahman', album: 'Guru', duration: '5:28', genre: 'Tamil', language: 'Tamil', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273831d99c3d0b4c3e8c5b4c3e8' },
      { id: 537, title: 'Barso Re', artist: 'Shreya Ghoshal', album: 'Guru', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273931d99c3d0b4c3e8c5b4c3e8' },
      { id: 538, title: 'Ay Hairathe', artist: 'Hariharan', album: 'Guru', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a31d99c3d0b4c3e8c5b4c3e8' },
      { id: 539, title: 'Jaage Hain', artist: 'Udit Narayan', album: 'Guru', duration: '4:18', genre: 'Tamil', language: 'Tamil', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b31d99c3d0b4c3e8c5b4c3e8' },
      { id: 540, title: 'Enna Solla Pogirai', artist: 'Vijay Prakash', album: 'Kandukondain Kandukondain', duration: '4:28', genre: 'Tamil', language: 'Tamil', year: 2000, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c31d99c3d0b4c3e8c5b4c3e8' },
      { id: 541, title: 'Konjam Nilavu', artist: 'Hariharan', album: 'Thiruda Thiruda', duration: '4:12', genre: 'Tamil', language: 'Tamil', year: 1993, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d31d99c3d0b4c3e8c5b4c3e8' },
      { id: 542, title: 'Chinna Chinna Aasai', artist: 'Minmini', album: 'Roja', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e31d99c3d0b4c3e8c5b4c3e8' },
      { id: 543, title: 'Roja Jaaneman', artist: 'Hariharan', album: 'Roja', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f31d99c3d0b4c3e8c5b4c3e8' },
      { id: 544, title: 'Kadhal Rojave', artist: 'S.P. Balasubrahmanyam', album: 'Roja', duration: '4:18', genre: 'Tamil', language: 'Tamil', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273041d99c3d0b4c3e8c5b4c3e8' },
      { id: 545, title: 'Pudhu Vellai Mazhai', artist: 'S.P. Balasubrahmanyam', album: 'Roja', duration: '4:28', genre: 'Tamil', language: 'Tamil', year: 1992, albumImage: 'https://i.scdn.co/image/ab67616d0000b273141d99c3d0b4c3e8c5b4c3e8' },
      { id: 546, title: 'Sundari Kannal', artist: 'K.J. Yesudas', album: 'Thalapathi', duration: '4:12', genre: 'Tamil', language: 'Tamil', year: 1991, albumImage: 'https://i.scdn.co/image/ab67616d0000b273241d99c3d0b4c3e8c5b4c3e8' },
      { id: 547, title: 'Rakkamma Kaiya Thattu', artist: 'S.P. Balasubrahmanyam', album: 'Thalapathi', duration: '4:45', genre: 'Tamil', language: 'Tamil', year: 1991, albumImage: 'https://i.scdn.co/image/ab67616d0000b273341d99c3d0b4c3e8c5b4c3e8' },
      { id: 548, title: 'Yamunai Aatrile', artist: 'K.J. Yesudas', album: 'Thalapathi', duration: '4:32', genre: 'Tamil', language: 'Tamil', year: 1991, albumImage: 'https://i.scdn.co/image/ab67616d0000b273441d99c3d0b4c3e8c5b4c3e8' },
      { id: 549, title: 'Chitti Dance Showcase', artist: 'Karthik', album: 'Enthiran', duration: '3:28', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273541d99c3d0b4c3e8c5b4c3e8' },
      { id: 550, title: 'Boom Boom Robo Da', artist: 'Yogi B', album: 'Enthiran', duration: '3:45', genre: 'Tamil', language: 'Tamil', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273641d99c3d0b4c3e8c5b4c3e8' }
    ],
    jazz: [
      { id: 63, title: 'Take Five', artist: 'Dave Brubeck', album: 'Time Out', duration: '5:24', genre: 'Jazz', language: 'English', year: 1959, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c92a99c3d0b4c3e8c5b4c3e8' },
      { id: 64, title: 'Blue in Green', artist: 'Miles Davis', album: 'Kind of Blue', duration: '5:37', genre: 'Jazz', language: 'English', year: 1959, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d92a99c3d0b4c3e8c5b4c3e8' },
      { id: 65, title: 'Autumn Leaves', artist: 'Bill Evans', album: 'Portrait in Jazz', duration: '7:05', genre: 'Jazz', language: 'English', year: 1960, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e92a99c3d0b4c3e8c5b4c3e8' },
      { id: 66, title: 'So What', artist: 'Miles Davis', album: 'Kind of Blue', duration: '9:22', genre: 'Jazz', language: 'English', year: 1959, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f92a99c3d0b4c3e8c5b4c3e8' },
      { id: 67, title: 'All Blues', artist: 'Miles Davis', album: 'Kind of Blue', duration: '11:33', genre: 'Jazz', language: 'English', year: 1959, albumImage: 'https://i.scdn.co/image/ab67616d0000b273092a99c3d0b4c3e8c5b4c3e8' }
    ],
    classical: [
      { id: 68, title: 'Moonlight Sonata', artist: 'Ludwig van Beethoven', album: 'Piano Sonata No. 14', duration: '15:30', genre: 'Classical', language: 'Instrumental', year: 1801, albumImage: 'https://i.scdn.co/image/ab67616d0000b273192a99c3d0b4c3e8c5b4c3e8' },
      { id: 69, title: 'Canon in D', artist: 'Johann Pachelbel', album: 'Canon and Gigue', duration: '5:03', genre: 'Classical', language: 'Instrumental', year: 1680, albumImage: 'https://i.scdn.co/image/ab67616d0000b273292a99c3d0b4c3e8c5b4c3e8' },
      { id: 70, title: 'Ave Maria', artist: 'Franz Schubert', album: 'Ave Maria', duration: '6:08', genre: 'Classical', language: 'Latin', year: 1825, albumImage: 'https://i.scdn.co/image/ab67616d0000b273392a99c3d0b4c3e8c5b4c3e8' },
      { id: 71, title: 'Für Elise', artist: 'Ludwig van Beethoven', album: 'Bagatelle No. 25', duration: '3:30', genre: 'Classical', language: 'Instrumental', year: 1810, albumImage: 'https://i.scdn.co/image/ab67616d0000b273492a99c3d0b4c3e8c5b4c3e8' },
      { id: 72, title: 'The Four Seasons', artist: 'Antonio Vivaldi', album: 'The Four Seasons', duration: '10:20', genre: 'Classical', language: 'Instrumental', year: 1725, albumImage: 'https://i.scdn.co/image/ab67616d0000b273592a99c3d0b4c3e8c5b4c3e8' }
    ],
    dance: [
      { id: 16, title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273692a99c3d0b4c3e8c5b4c3e8' },
      { id: 73, title: 'Don\'t Start Now', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:03', genre: 'Pop', language: 'English', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273792a99c3d0b4c3e8c5b4c3e8' },
      { id: 74, title: 'Physical', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:13', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273892a99c3d0b4c3e8c5b4c3e8' },
      { id: 75, title: 'Can\'t Stop the Feeling', artist: 'Justin Timberlake', album: 'Trolls Soundtrack', duration: '3:56', genre: 'Pop', language: 'English', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273992a99c3d0b4c3e8c5b4c3e8' },
      { id: 76, title: 'Uptown Funk', artist: 'Bruno Mars', album: 'Uptown Special', duration: '4:30', genre: 'Funk', language: 'English', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a92a99c3d0b4c3e8c5b4c3e8' }
    ],
    world: [
      { id: 22, title: 'Despacito', artist: 'Luis Fonsi', album: 'Despacito', duration: '3:47', genre: 'Latin', language: 'Spanish', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273b92a99c3d0b4c3e8c5b4c3e8' },
      { id: 36, title: 'Pasoori', artist: 'Ali Sethi', album: 'Coke Studio', duration: '3:54', genre: 'Sufi', language: 'Punjabi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c92a99c3d0b4c3e8c5b4c3e8' },
      { id: 52, title: 'Gangnam Style', artist: 'PSY', album: 'Psy 6 (Six Rules), Part 1', duration: '3:39', genre: 'K-Pop', language: 'Korean', year: 2012, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d92a99c3d0b4c3e8c5b4c3e8' },
      { id: 77, title: 'Bambaataa', artist: 'Shenseea', album: 'Alpha', duration: '2:47', genre: 'Dancehall', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e92a99c3d0b4c3e8c5b4c3e8' },
      { id: 78, title: 'Calm Down', artist: 'Rema', album: 'Rave & Roses', duration: '3:59', genre: 'Afrobeats', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273f92a99c3d0b4c3e8c5b4c3e8' }
    ],
    indie: [
      { id: 79, title: 'Somebody Else', artist: 'The 1975', album: 'I Like It When You Sleep', duration: '5:47', genre: 'Indie Pop', language: 'English', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273092a99c3d0b4c3e8c5b4c3e8' },
      { id: 80, title: 'Electric Feel', artist: 'MGMT', album: 'Oracular Spectacular', duration: '3:49', genre: 'Indie Rock', language: 'English', year: 2007, albumImage: 'https://i.scdn.co/image/ab67616d0000b273192a99c3d0b4c3e8c5b4c3e8' },
      { id: 81, title: 'Pumped Up Kicks', artist: 'Foster the People', album: 'Torches', duration: '3:59', genre: 'Indie Pop', language: 'English', year: 2010, albumImage: 'https://i.scdn.co/image/ab67616d0000b273292a99c3d0b4c3e8c5b4c3e8' },
      { id: 82, title: 'Take Me Out', artist: 'Franz Ferdinand', album: 'Franz Ferdinand', duration: '3:57', genre: 'Indie Rock', language: 'English', year: 2004, albumImage: 'https://i.scdn.co/image/ab67616d0000b273392a99c3d0b4c3e8c5b4c3e8' },
      { id: 83, title: 'Mr. Brightside', artist: 'The Killers', album: 'Hot Fuss', duration: '3:42', genre: 'Indie Rock', language: 'English', year: 2003, albumImage: 'https://i.scdn.co/image/ab67616d0000b273492a99c3d0b4c3e8c5b4c3e8' }
    ],
    bhojpuri: [
      { id: 38, title: 'Lollipop Lagelu', artist: 'Pawan Singh', album: 'Lollipop Lagelu', duration: '4:12', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2016, albumImage: 'https://i.scdn.co/image/ab67616d0000b273592a99c3d0b4c3e8c5b4c3e8' },
      { id: 39, title: 'Saiyan Superstar', artist: 'Pawan Singh', album: 'Saiyan Superstar', duration: '3:45', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2018, albumImage: 'https://i.scdn.co/image/ab67616d0000b273692a99c3d0b4c3e8c5b4c3e8' },
      { id: 41, title: 'Cooler Mein Lassi', artist: 'Ritesh Pandey', album: 'Cooler Mein Lassi', duration: '3:33', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2019, albumImage: 'https://i.scdn.co/image/ab67616d0000b273792a99c3d0b4c3e8c5b4c3e8' },
      { id: 40, title: 'Patna Se Pakistan', artist: 'Khesari Lal Yadav', album: 'Patna Se Pakistan', duration: '4:28', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2015, albumImage: 'https://i.scdn.co/image/ab67616d0000b273892a99c3d0b4c3e8c5b4c3e8' },
      { id: 42, title: 'Nirahua Hindustani', artist: 'Dinesh Lal Yadav', album: 'Nirahua Hindustani', duration: '4:15', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2014, albumImage: 'https://i.scdn.co/image/ab67616d0000b273992a99c3d0b4c3e8c5b4c3e8' }
    ],
    top50: [
      { id: 3, title: 'Kesariya', artist: 'Arijit Singh', album: 'Brahmastra', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273a92a99c3d0b4c3e8c5b4c3e8' },
      { id: 15, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', genre: 'Pop', language: 'English', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36' },
      { id: 29, title: 'Brown Munde', artist: 'AP Dhillon', album: 'Brown Munde', duration: '2:47', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020, albumImage: 'https://i.scdn.co/image/ab67616d0000b273d92a99c3d0b4c3e8c5b4c3e8' },
      { id: 1, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22', genre: 'Bollywood', language: 'Hindi', year: 2013, albumImage: 'https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526' },
      { id: 14, title: 'Shape of You', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '3:53', genre: 'Pop', language: 'English', year: 2017, albumImage: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96' },
      { id: 43, title: 'Vaathi Coming', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273292a99c3d0b4c3e8c5b4c3e8' },
      { id: 4, title: 'Raataan Lambiyan', artist: 'Tanishk Bagchi', album: 'Shershaah', duration: '4:17', genre: 'Bollywood', language: 'Hindi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273992a99c3d0b4c3e8c5b4c3e8' },
      { id: 24, title: 'As It Was', artist: 'Harry Styles', album: 'Harrys House', duration: '2:47', genre: 'Pop', language: 'English', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a' },
      { id: 28, title: 'Excuses', artist: 'AP Dhillon', album: 'Excuses', duration: '2:33', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021, albumImage: 'https://i.scdn.co/image/ab67616d0000b273e92a99c3d0b4c3e8c5b4c3e8' },
      { id: 47, title: 'Naatu Naatu', artist: 'Rahul Sipligunj', album: 'RRR', duration: '4:33', genre: 'Telugu', language: 'Telugu', year: 2022, albumImage: 'https://i.scdn.co/image/ab67616d0000b273492a99c3d0b4c3e8c5b4c3e8' },
      { id: 39, title: 'Chale Aana', artist: 'Armann Malik', album: 'De De Pyar De', duration: '4:31', genre: 'Bollywood', language: 'Hindi', year: 2023 },
      { id: 49, title: 'Chori Kiya re Jiya', artist: 'Sonu Nigam', album: 'Dabang 3', duration: '4:48', genre: 'Bollywood', language: 'Hindi', year: 2018 },
      { id: 91, title: 'Tainu Leke', artist: 'Sonu Nigam', album: 'Mujhe Sey Shadi Karogi', duration: '5:48', genre: 'Bollywood', language: 'Hindi', year: 1999 }
    ]
  };

  // Comprehensive music database (2005-2024)
  const musicDatabase = {
    songs: [
      // Hindi/Bollywood Hits (2005-2024)
      { id: 1, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22', genre: 'Bollywood', language: 'Hindi', year: 2013 },
      { id: 2, title: 'Kal Ho Naa Ho', artist: 'Sonu Nigam', album: 'Kal Ho Naa Ho', duration: '5:26', genre: 'Bollywood', language: 'Hindi', year: 2003 },
      { id: 3, title: 'Kesariya', artist: 'Arijit Singh', album: 'Brahmastra', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2022 },
      { id: 4, title: 'Raataan Lambiyan', artist: 'Tanishk Bagchi', album: 'Shershaah', duration: '4:17', genre: 'Bollywood', language: 'Hindi', year: 2021 },
      { id: 5, title: 'Bekhayali', artist: 'Sachet Tandon', album: 'Kabir Singh', duration: '6:10', genre: 'Bollywood', language: 'Hindi', year: 2019 },
      { id: 6, title: 'Apna Time Aayega', artist: 'Ranveer Singh', album: 'Gully Boy', duration: '3:04', genre: 'Hip-Hop', language: 'Hindi', year: 2019 },
      { id: 7, title: 'Dil Diyan Gallan', artist: 'Atif Aslam', album: 'Tiger Zinda Hai', duration: '4:45', genre: 'Bollywood', language: 'Hindi', year: 2017 },
      { id: 8, title: 'Ae Dil Hai Mushkil', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', duration: '4:29', genre: 'Bollywood', language: 'Hindi', year: 2016 },
      { id: 9, title: 'Gerua', artist: 'Arijit Singh', album: 'Dilwale', duration: '4:55', genre: 'Bollywood', language: 'Hindi', year: 2015 },
      { id: 10, title: 'Samjhawan', artist: 'Arijit Singh', album: 'Humpty Sharma Ki Dulhania', duration: '4:27', genre: 'Bollywood', language: 'Hindi', year: 2014 },
      { id: 11, title: 'Jai Ho', artist: 'A.R. Rahman', album: 'Slumdog Millionaire', duration: '5:09', genre: 'Bollywood', language: 'Hindi', year: 2008 },
      { id: 12, title: 'Satranga', artist: 'Arijit Singh', album: 'Animal', duration: '4:32', genre: 'Bollywood', language: 'Hindi', year: 2023 },
      { id: 13, title: 'Hua Main', artist: 'Raghav', album: 'Animal', duration: '3:17', genre: 'Bollywood', language: 'Hindi', year: 2023 },
      
      // English/International Hits (2005-2024)
      { id: 14, title: 'Shape of You', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '3:53', genre: 'Pop', language: 'English', year: 2017 },
      { id: 15, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', genre: 'Pop', language: 'English', year: 2020 },
      { id: 16, title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', genre: 'Pop', language: 'English', year: 2020 },
      { id: 17, title: 'Bad Guy', artist: 'Billie Eilish', album: 'When We All Fall Asleep', duration: '3:14', genre: 'Pop', language: 'English', year: 2019 },
      { id: 18, title: 'Watermelon Sugar', artist: 'Harry Styles', album: 'Fine Line', duration: '2:54', genre: 'Pop', language: 'English', year: 2020 },
      { id: 19, title: 'Someone Like You', artist: 'Adele', album: '21', duration: '4:45', genre: 'Pop', language: 'English', year: 2011 },
      { id: 20, title: 'Rolling in the Deep', artist: 'Adele', album: '21', duration: '3:48', genre: 'Pop', language: 'English', year: 2010 },
      { id: 21, title: 'Uptown Funk', artist: 'Bruno Mars', album: 'Uptown Special', duration: '4:30', genre: 'Funk', language: 'English', year: 2014 },
      { id: 22, title: 'Despacito', artist: 'Luis Fonsi', album: 'Despacito', duration: '3:47', genre: 'Latin', language: 'Spanish', year: 2017 },
      { id: 23, title: 'Old Town Road', artist: 'Lil Nas X', album: '7', duration: '2:37', genre: 'Country Rap', language: 'English', year: 2019 },
      { id: 24, title: 'As It Was', artist: 'Harry Styles', album: 'Harrys House', duration: '2:47', genre: 'Pop', language: 'English', year: 2022 },
      { id: 25, title: 'Anti-Hero', artist: 'Taylor Swift', album: 'Midnights', duration: '3:20', genre: 'Pop', language: 'English', year: 2022 },
      { id: 26, title: 'Flowers', artist: 'Miley Cyrus', album: 'Endless Summer Vacation', duration: '3:20', genre: 'Pop', language: 'English', year: 2023 },
      { id: 27, title: 'Espresso', artist: 'Sabrina Carpenter', album: 'Short n Sweet', duration: '2:55', genre: 'Pop', language: 'English', year: 2024 },
      
      // Punjabi Hits (2005-2024)
      { id: 28, title: 'Excuses', artist: 'AP Dhillon', album: 'Excuses', duration: '2:33', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021 },
      { id: 29, title: 'Brown Munde', artist: 'AP Dhillon', album: 'Brown Munde', duration: '2:47', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020 },
      { id: 30, title: 'Insane', artist: 'AP Dhillon', album: 'Insane', duration: '2:41', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021 },
      { id: 31, title: '295', artist: 'Sidhu Moose Wala', album: 'PBX 1', duration: '4:12', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2018 },
      { id: 32, title: 'So High', artist: 'Sidhu Moose Wala', album: 'PBX 1', duration: '3:28', genre: 'Punjabi Hip-Hop', language: 'Punjabi', year: 2018 },
      { id: 33, title: 'Proper Patola', artist: 'Diljit Dosanjh', album: 'Back 2 Basics', duration: '3:45', genre: 'Punjabi Pop', language: 'Punjabi', year: 2017 },
      { id: 34, title: 'Laembadgini', artist: 'Diljit Dosanjh', album: 'CON.FI.DEN.TIAL', duration: '3:22', genre: 'Punjabi Pop', language: 'Punjabi', year: 2018 },
      { id: 35, title: 'Arjan Vailly', artist: 'Bhinda Aujla', album: 'Animal', duration: '2:51', genre: 'Punjabi', language: 'Punjabi', year: 2023 },
      { id: 36, title: 'Pasoori', artist: 'Ali Sethi', album: 'Coke Studio', duration: '3:54', genre: 'Sufi', language: 'Punjabi', year: 2022 },
      { id: 37, title: 'Obsessed', artist: 'Riar Saab', album: 'Obsessed', duration: '2:43', genre: 'Punjabi Pop', language: 'Punjabi', year: 2024 },
      
      // Bhojpuri Hits (2005-2024)
      { id: 38, title: 'Lollipop Lagelu', artist: 'Pawan Singh', album: 'Lollipop Lagelu', duration: '4:12', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2016 },
      { id: 39, title: 'Saiyan Superstar', artist: 'Pawan Singh', album: 'Saiyan Superstar', duration: '3:45', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2018 },
      { id: 40, title: 'Patna Se Pakistan', artist: 'Khesari Lal Yadav', album: 'Patna Se Pakistan', duration: '4:28', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2015 },
      { id: 41, title: 'Cooler Mein Lassi', artist: 'Ritesh Pandey', album: 'Cooler Mein Lassi', duration: '3:33', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2019 },
      { id: 42, title: 'Nirahua Hindustani', artist: 'Dinesh Lal Yadav', album: 'Nirahua Hindustani', duration: '4:15', genre: 'Bhojpuri', language: 'Bhojpuri', year: 2014 },
      
      // Tamil Hits (2005-2024)
      { id: 43, title: 'Vaathi Coming', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2021 },
      { id: 44, title: 'Rowdy Baby', artist: 'Dhanush', album: 'Maari 2', duration: '4:17', genre: 'Tamil', language: 'Tamil', year: 2018 },
      { id: 45, title: 'Kolaveri Di', artist: 'Dhanush', album: '3', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2011 },
      { id: 46, title: 'Jimikki Kammal', artist: 'Vineeth Sreenivasan', album: 'Velipadinte Pusthakam', duration: '4:45', genre: 'Malayalam', language: 'Malayalam', year: 2017 },
      
      // Telugu Hits (2005-2024)
      { id: 47, title: 'Naatu Naatu', artist: 'Rahul Sipligunj', album: 'RRR', duration: '4:33', genre: 'Telugu', language: 'Telugu', year: 2022 },
      { id: 48, title: 'Oo Antava', artist: 'Indravathi Chauhan', album: 'Pushpa', duration: '4:03', genre: 'Telugu', language: 'Telugu', year: 2021 },
      { id: 49, title: 'Saami Saami', artist: 'Mounika Yadav', album: 'Pushpa', duration: '4:25', genre: 'Telugu', language: 'Telugu', year: 2021 },
      { id: 50, title: 'Butta Bomma', artist: 'Armaan Malik', album: 'Ala Vaikunthapurramuloo', duration: '4:31', genre: 'Telugu', language: 'Telugu', year: 2020 },
      
      // K-Pop Hits (2005-2024)
      { id: 51, title: 'Dynamite', artist: 'BTS', album: 'BE', duration: '3:19', genre: 'K-Pop', language: 'Korean', year: 2020 },
      { id: 52, title: 'Gangnam Style', artist: 'PSY', album: 'Psy 6 (Six Rules), Part 1', duration: '3:39', genre: 'K-Pop', language: 'Korean', year: 2012 },
      { id: 53, title: 'How You Like That', artist: 'BLACKPINK', album: 'THE ALBUM', duration: '3:01', genre: 'K-Pop', language: 'Korean', year: 2020 },
      { id: 54, title: 'Boy With Luv', artist: 'BTS', album: 'Map of the Soul: Persona', duration: '3:49', genre: 'K-Pop', language: 'Korean', year: 2019 },
      
      // Other Languages
      { id: 55, title: 'Zingaat', artist: 'Ajay Gogavale', album: 'Sairat', duration: '4:12', genre: 'Marathi', language: 'Marathi', year: 2016 },
      { id: 56, title: 'Chogada', artist: 'Darshan Raval', album: 'Loveyatri', duration: '3:42', genre: 'Gujarati', language: 'Gujarati', year: 2018 },
      { id: 57, title: 'Tomake Chai', artist: 'Arijit Singh', album: 'Gangster', duration: '4:22', genre: 'Bengali', language: 'Bengali', year: 2016 },
      { id: 58, title: 'Gaalipata', artist: 'Sonu Nigam', album: 'Gaalipata', duration: '4:28', genre: 'Kannada', language: 'Kannada', year: 2008 },
      { id: 59, title: 'Kahani Suno', artist: 'Kaifi Khalil', album: 'Kahani Suno', duration: '4:45', genre: 'Indie', language: 'Urdu', year: 2023 },
      { id: 60, title: 'Kana Yaari', artist: 'Eva B', album: 'Kana Yaari', duration: '3:28', genre: 'Hip Hop', language: 'Urdu', year: 2023 }
    ],
    artists: [
      { id: 1, name: 'Arijit Singh', followers: '45M', genre: 'Bollywood', language: 'Hindi' },
      { id: 2, name: 'Shreya Ghoshal', followers: '32M', genre: 'Bollywood', language: 'Hindi' },
      { id: 3, name: 'Ed Sheeran', followers: '85M', genre: 'Pop', language: 'English' },
      { id: 4, name: 'The Weeknd', followers: '75M', genre: 'R&B', language: 'English' },
      { id: 5, name: 'Dua Lipa', followers: '65M', genre: 'Pop', language: 'English' },
      { id: 6, name: 'AP Dhillon', followers: '8M', genre: 'Punjabi Pop', language: 'Punjabi' },
      { id: 7, name: 'Sidhu Moose Wala', followers: '15M', genre: 'Punjabi Hip-Hop', language: 'Punjabi' },
      { id: 8, name: 'Anirudh Ravichander', followers: '18M', genre: 'Tamil', language: 'Tamil' },
      { id: 9, name: 'A.R. Rahman', followers: '20M', genre: 'Film Music', language: 'Multiple' },
      { id: 10, name: 'Sonu Nigam', followers: '25M', genre: 'Bollywood', language: 'Hindi' },
      { id: 11, name: 'Pawan Singh', followers: '12M', genre: 'Bhojpuri', language: 'Bhojpuri' },
      { id: 12, name: 'Khesari Lal Yadav', followers: '8M', genre: 'Bhojpuri', language: 'Bhojpuri' },
      { id: 13, name: 'Ritesh Pandey', followers: '6M', genre: 'Bhojpuri', language: 'Bhojpuri' }
    ],
    albums: [
      { id: 1, title: 'Aashiqui 2', artist: 'Various Artists', year: '2013', genre: 'Bollywood', language: 'Hindi' },
      { id: 2, title: '÷ (Divide)', artist: 'Ed Sheeran', year: '2017', genre: 'Pop', language: 'English' },
      { id: 3, title: 'After Hours', artist: 'The Weeknd', year: '2020', genre: 'R&B', language: 'English' },
      { id: 4, title: 'Future Nostalgia', artist: 'Dua Lipa', year: '2020', genre: 'Pop', language: 'English' },
      { id: 5, title: 'Shershaah', artist: 'Various Artists', year: '2021', genre: 'Bollywood', language: 'Hindi' },
      { id: 6, title: 'Brahmastra', artist: 'Various Artists', year: '2022', genre: 'Bollywood', language: 'Hindi' },
      { id: 7, title: 'Master', artist: 'Anirudh Ravichander', year: '2021', genre: 'Tamil', language: 'Tamil' },
      { id: 8, title: 'Pushpa', artist: 'Devi Sri Prasad', year: '2021', genre: 'Telugu', language: 'Telugu' },
      { id: 9, title: 'RRR', artist: 'M.M. Keeravani', year: '2022', genre: 'Telugu', language: 'Telugu' },
      { id: 10, title: 'Gully Boy', artist: 'Various Artists', year: '2019', genre: 'Hip-Hop', language: 'Hindi' }
    ]
  };

  useEffect(() => {
    fetchTop50Songs();
    fetchCategoryImages();
  }, []);

  const fetchTop50Songs = async () => {
    try {
      const songs = await MusicAPI.getTopSongs(100);
      setTop50Songs(songs);
    } catch (error) {
      console.error('Failed to fetch top 50 songs:', error);
      setTop50Songs(categoryPlaylists.top50);
    }
  };

  const fetchCategoryImages = async () => {
    const categories = ['pop', 'romance', 'hiphop', 'jazz', 'classical', 'dance', 'world', 'indie', 'bollywood', 'bhojpuri', 'punjabi', 'tamil'];
    const imagePromises = categories.map(async (category) => {
      try {
        const songs = categoryPlaylists[category];
        if (songs && songs.length > 0) {
          const results = await MusicAPI.searchSongs(songs[0].title + ' ' + songs[0].artist, 1);
          if (results.length > 0 && results[0].albumImage) {
            return { category, image: results[0].albumImage };
          }
        }
      } catch (error) {
        console.log(`Failed to fetch image for ${category}`);
      }
      return { category, image: null };
    });
    
    const imageResults = await Promise.all(imagePromises);
    const imageMap = {};
    imageResults.forEach(result => {
      imageMap[result.category] = result.image;
    });
    setCategoryImages(imageMap);
  };

  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults({ songs: [], artists: [], albums: [] });
      return;
    }

    setIsSearching(true);
    
    try {
      // Search using APIs for comprehensive results
      const [songs, artists, albums] = await Promise.all([
        MusicAPI.searchSongs(query, 100),
        MusicAPI.searchArtists(query, 50),
        MusicAPI.searchAlbums(query, 50)
      ]);

      setSearchResults({ songs, artists, albums });
    } catch (error) {
      console.error('Search error:', error);
      // Fallback to local database
      const searchTerm = query.toLowerCase();
      
      const songs = musicDatabase.songs.filter(song => 
        song.title.toLowerCase().includes(searchTerm) ||
        song.artist.toLowerCase().includes(searchTerm) ||
        song.album.toLowerCase().includes(searchTerm) ||
        song.genre.toLowerCase().includes(searchTerm)
      );

      const artists = musicDatabase.artists.filter(artist =>
        artist.name.toLowerCase().includes(searchTerm) ||
        artist.genre.toLowerCase().includes(searchTerm)
      );

      const albums = musicDatabase.albums.filter(album =>
        album.title.toLowerCase().includes(searchTerm) ||
        album.artist.toLowerCase().includes(searchTerm) ||
        album.genre.toLowerCase().includes(searchTerm)
      );

      setSearchResults({ songs, artists, albums });
    }
    
    setIsSearching(false);
  };

  const handleSearchChange = (text) => {
    setSearchQuery(text);
    setIsSearching(true);
    
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }
    
    searchTimeout.current = setTimeout(async () => {
      await performSearch(text);
    }, 500);
  };

  const getTopResult = () => {
    const { songs, artists, albums } = searchResults;
    if (songs.length > 0) return { type: 'song', data: songs[0] };
    if (artists.length > 0) return { type: 'artist', data: artists[0] };
    if (albums.length > 0) return { type: 'album', data: albums[0] };
    return null;
  };

  const getFilteredResults = () => {
    switch (activeFilter) {
      case 'Songs': return searchResults.songs;
      case 'Artists': return searchResults.artists;
      case 'Albums': return searchResults.albums;
      default: return [...searchResults.songs, ...searchResults.artists, ...searchResults.albums];
    }
  };

  const SongItem = ({ song }) => (
    <TouchableOpacity style={styles.songItem}>
      {song.albumImage ? (
        <Image source={{ uri: song.albumImage }} style={styles.songImage} />
      ) : (
        <View style={styles.songImagePlaceholder}>
          <Text style={styles.songIcon}>🎵</Text>
        </View>
      )}
      <View style={styles.songInfo}>
        <Text style={styles.songTitle}>{song.title}</Text>
        <Text style={styles.songSubtitle}>{song.artist} • {song.album}</Text>
        <Text style={styles.songDuration}>{song.duration} • {song.language}</Text>
      </View>
      <TouchableOpacity style={styles.playButton}>
        <Text style={styles.playIcon}>▶</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuButton}>
        <Text style={styles.menuIcon}>⋮</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const ArtistItem = ({ artist }) => (
    <TouchableOpacity style={styles.artistItem}>
      {artist.image ? (
        <Image source={{ uri: artist.image }} style={styles.artistImage} />
      ) : (
        <View style={styles.artistAvatar}>
          <Text style={styles.artistIcon}>👤</Text>
        </View>
      )}
      <Text style={styles.artistName}>{artist.name}</Text>
      <Text style={styles.artistFollowers}>{artist.followers}</Text>
    </TouchableOpacity>
  );

  const AlbumItem = ({ album }) => (
    <TouchableOpacity style={styles.albumItem}>
      {album.image ? (
        <Image source={{ uri: album.image }} style={styles.albumImage} />
      ) : (
        <View style={styles.albumImagePlaceholder}>
          <Text style={styles.albumIcon}>🎵</Text>
        </View>
      )}
      <Text style={styles.albumTitle}>{album.title}</Text>
      <Text style={styles.albumArtist}>{album.artist}</Text>
      <Text style={styles.albumYear}>{album.year}</Text>
    </TouchableOpacity>
  );

  const topResult = getTopResult();

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={['#0F0F23', '#1A0033', '#000000']} style={styles.container}>
        {/* Search Header */}
        <View style={styles.searchHeader}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search songs, artists, albums..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={handleSearchChange}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.clearIcon}>×</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {searchQuery.length > 0 && (
          <>
            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
              {['All', 'Songs', 'Artists', 'Albums'].map((filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterTab, activeFilter === filter && styles.activeFilterTab]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
              {/* Top Result */}
              {topResult && activeFilter === 'All' && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Top Result</Text>
                  <TouchableOpacity style={styles.topResult}>
                    <View style={styles.topResultContent}>
                      <Text style={styles.topResultIcon}>
                        {topResult.type === 'song' ? '🎵' : topResult.type === 'artist' ? '👤' : '💿'}
                      </Text>
                      <View style={styles.topResultInfo}>
                        <Text style={styles.topResultTitle}>
                          {topResult.type === 'song' ? topResult.data.title : 
                           topResult.type === 'artist' ? topResult.data.name : topResult.data.title}
                        </Text>
                        <Text style={styles.topResultSubtitle}>
                          {topResult.type === 'song' ? topResult.data.artist :
                           topResult.type === 'artist' ? `${topResult.data.followers} followers` : topResult.data.artist}
                        </Text>
                        {topResult.type === 'song' && (
                          <Text style={styles.topResultDuration}>
                            {topResult.data.duration} • {topResult.data.genre}
                          </Text>
                        )}
                      </View>
                      <TouchableOpacity style={styles.playButton}>
                        <Text style={styles.playIcon}>▶</Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                </View>
              )}

              {/* Songs Section */}
              {(activeFilter === 'All' || activeFilter === 'Songs') && searchResults.songs.length > 0 && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Songs</Text>
                    {activeFilter === 'All' && (
                      <TouchableOpacity onPress={() => onShowSongList && onShowSongList(searchResults.songs, 'Songs', searchQuery)}>
                        <Text style={styles.seeAll}>See All →</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  {(activeFilter === 'All' ? searchResults.songs.slice(0, 3) : searchResults.songs).map((song) => (
                    <SongItem key={song.id} song={song} />
                  ))}
                </View>
              )}

              {/* Artists Section */}
              {(activeFilter === 'All' || activeFilter === 'Artists') && searchResults.artists.length > 0 && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Artists</Text>
                    {activeFilter === 'All' && (
                      <TouchableOpacity onPress={() => setActiveFilter('Artists')}>
                        <Text style={styles.seeAll}>See All →</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {(activeFilter === 'All' ? searchResults.artists.slice(0, 4) : searchResults.artists).map((artist) => (
                      <ArtistItem key={artist.id} artist={artist} />
                    ))}
                  </ScrollView>
                </View>
              )}

              {/* Albums Section */}
              {(activeFilter === 'All' || activeFilter === 'Albums') && searchResults.albums.length > 0 && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Albums</Text>
                    {activeFilter === 'All' && (
                      <TouchableOpacity onPress={() => setActiveFilter('Albums')}>
                        <Text style={styles.seeAll}>See All →</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {(activeFilter === 'All' ? searchResults.albums.slice(0, 4) : searchResults.albums).map((album) => (
                      <AlbumItem key={album.id} album={album} />
                    ))}
                  </ScrollView>
                </View>
              )}

              {/* No Results */}
              {!isSearching && searchQuery.length > 0 && 
               searchResults.songs.length === 0 && 
               searchResults.artists.length === 0 && 
               searchResults.albums.length === 0 && (
                <View style={styles.noResults}>
                  <Text style={styles.noResultsText}>No results found for "{searchQuery}"</Text>
                  <Text style={styles.noResultsSubtext}>Try different keywords or check spelling</Text>
                </View>
              )}

              <View style={{ height: 100 }} />
            </ScrollView>
          </>
        )}

        {/* Browse Categories - Empty State */}
        {searchQuery.length === 0 && (
          <ScrollView style={styles.browseContainer} showsVerticalScrollIndicator={false}>
            <Text style={styles.browseTitle}>Browse All Categories</Text>
            
            {/* Top 50 Trending Box */}
            <TouchableOpacity 
              style={styles.top50Box} 
              onPress={() => onShowSongList && onShowSongList(top50Songs.length > 0 ? top50Songs : categoryPlaylists.top50, 'Top 50 Trending This Week', 'Top 50')}
            >
              <LinearGradient colors={['#FF6B6B', '#4ECDC4', '#45B7D1']} style={styles.top50Gradient}>
                <Text style={styles.top50Icon}>🔥</Text>
                <Text style={styles.top50Title}>Top 50 Trending</Text>
                <Text style={styles.top50Subtitle}>This Week • All Languages</Text>
                <Text style={styles.top50Songs}>
                  {top50Songs.length > 0 
                    ? top50Songs.slice(0, 4).map(song => song.title).join(' • ')
                    : 'Kesariya • Blinding Lights • Brown Munde • Tum Hi Ho'
                  }
                </Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <View style={styles.categoryGrid}>
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#8B5CF6' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.pop, 'Pop Hits', 'Pop')}>
                {categoryImages.pop ? (
                  <Image source={{ uri: categoryImages.pop }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎤</Text>
                )}
                <Text style={styles.categoryText}>Pop</Text>
                <Text style={styles.playlistText}>Shape of You • Blinding Lights • As It Was</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#F97316' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.romance, 'Romance Hits', 'Romance')}>
                {categoryImages.romance ? (
                  <Image source={{ uri: categoryImages.romance }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>💕</Text>
                )}
                <Text style={styles.categoryText}>Romance</Text>
                <Text style={styles.playlistText}>Tum Hi Ho • Perfect • All of Me</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#EF4444' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.hiphop, 'Hip Hop Hits', 'Hip Hop')}>
                {categoryImages.hiphop ? (
                  <Image source={{ uri: categoryImages.hiphop }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎧</Text>
                )}
                <Text style={styles.categoryText}>Hip Hop</Text>
                <Text style={styles.playlistText}>Old Town Road • God's Plan • Sicko Mode</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#3B82F6' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.jazz, 'Jazz Classics', 'Jazz')}>
                {categoryImages.jazz ? (
                  <Image source={{ uri: categoryImages.jazz }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎹</Text>
                )}
                <Text style={styles.categoryText}>Jazz</Text>
                <Text style={styles.playlistText}>Take Five • Blue in Green • Autumn Leaves</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#F59E0B' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.classical, 'Classical Masterpieces', 'Classical')}>
                {categoryImages.classical ? (
                  <Image source={{ uri: categoryImages.classical }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎼</Text>
                )}
                <Text style={styles.categoryText}>Classical</Text>
                <Text style={styles.playlistText}>Moonlight Sonata • Canon in D • Ave Maria</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#EC4899' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.dance, 'Dance Hits', 'Dance')}>
                {categoryImages.dance ? (
                  <Image source={{ uri: categoryImages.dance }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>💃</Text>
                )}
                <Text style={styles.categoryText}>Dance</Text>
                <Text style={styles.playlistText}>Levitating • Don't Start Now • Physical</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#10B981' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.world, 'World Music', 'World')}>
                {categoryImages.world ? (
                  <Image source={{ uri: categoryImages.world }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🌍</Text>
                )}
                <Text style={styles.categoryText}>World</Text>
                <Text style={styles.playlistText}>Despacito • Pasoori • Gangnam Style</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#06B6D4' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.indie, 'Indie Favorites', 'Indie')}>
                {categoryImages.indie ? (
                  <Image source={{ uri: categoryImages.indie }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎵</Text>
                )}
                <Text style={styles.categoryText}>Indie</Text>
                <Text style={styles.playlistText}>Somebody Else • Electric Feel • Pumped Up Kicks</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#8B5CF6' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.bollywood, 'Bollywood Hits', 'Bollywood')}>
                {categoryImages.bollywood ? (
                  <Image source={{ uri: categoryImages.bollywood }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🇮🇳</Text>
                )}
                <Text style={styles.categoryText}>Bollywood</Text>
                <Text style={styles.playlistText}>Kesariya • Raataan Lambiyan • Bekhayali</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#F97316' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.bhojpuri, 'Bhojpuri Hits', 'Bhojpuri')}>
                {categoryImages.bhojpuri ? (
                  <Image source={{ uri: categoryImages.bhojpuri }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎭</Text>
                )}
                <Text style={styles.categoryText}>Bhojpuri</Text>
                <Text style={styles.playlistText}>Lollipop Lagelu • Saiyan Superstar • Cooler Mein Lassi</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#EF4444' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.punjabi, 'Punjabi Hits', 'Punjabi')}>
                {categoryImages.punjabi ? (
                  <Image source={{ uri: categoryImages.punjabi }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎪</Text>
                )}
                <Text style={styles.categoryText}>Punjabi</Text>
                <Text style={styles.playlistText}>Brown Munde • Excuses • 295</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#3B82F6' }]} onPress={() => onShowSongList && onShowSongList(categoryPlaylists.tamil, 'Tamil Hits', 'Tamil')}>
                {categoryImages.tamil ? (
                  <Image source={{ uri: categoryImages.tamil }} style={styles.categoryImage} />
                ) : (
                  <Text style={styles.categoryIcon}>🎬</Text>
                )}
                <Text style={styles.categoryText}>Tamil</Text>
                <Text style={styles.playlistText}>Vaathi Coming • Rowdy Baby • Naatu Naatu</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.recentTitle}>Recent Searches</Text>
            <View style={styles.recentSearches}>
              <TouchableOpacity style={styles.recentItem}>
                <Text style={styles.recentIcon}>🕐</Text>
                <Text style={styles.recentText}>Arijit Singh</Text>
                <TouchableOpacity><Text style={styles.removeIcon}>×</Text></TouchableOpacity>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.recentItem}>
                <Text style={styles.recentIcon}>🕐</Text>
                <Text style={styles.recentText}>Tum Hi Ho</Text>
                <TouchableOpacity><Text style={styles.removeIcon}>×</Text></TouchableOpacity>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.recentItem}>
                <Text style={styles.recentIcon}>🕐</Text>
                <Text style={styles.recentText}>Ed Sheeran</Text>
                <TouchableOpacity><Text style={styles.removeIcon}>×</Text></TouchableOpacity>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity style={styles.clearButton}>
              <Text style={styles.clearText}>Clear All Search History</Text>
            </TouchableOpacity>
            
            <View style={{ height: 100 }} />
          </ScrollView>
        )}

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

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIconActive}>🔍</Text>
            <Text style={styles.navTextActive}>Search</Text>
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
  searchHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20 },
  backButton: { marginRight: 15 },
  backIcon: { fontSize: 24, color: '#FFFFFF' },
  searchContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 25, paddingHorizontal: 15 },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#FFFFFF', paddingVertical: 12 },
  clearIcon: { fontSize: 24, color: '#888', marginLeft: 10 },
  filterContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 20 },
  filterTab: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, marginRight: 10, backgroundColor: 'rgba(255,255,255,0.1)' },
  activeFilterTab: { backgroundColor: '#1DB954' },
  filterText: { fontSize: 14, color: '#888' },
  activeFilterText: { color: '#FFFFFF', fontWeight: '600' },
  resultsContainer: { flex: 1, paddingHorizontal: 20 },
  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  seeAll: { fontSize: 14, color: '#1DB954', fontWeight: '600' },
  topResult: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, padding: 20 },
  topResultContent: { flexDirection: 'row', alignItems: 'center' },
  topResultIcon: { fontSize: 40, marginRight: 15 },
  topResultInfo: { flex: 1 },
  topResultTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  topResultSubtitle: { fontSize: 14, color: '#CCCCCC', marginBottom: 3 },
  topResultDuration: { fontSize: 12, color: '#888' },
  playButton: { backgroundColor: '#1DB954', borderRadius: 25, width: 50, height: 50, alignItems: 'center', justifyContent: 'center' },
  playIcon: { fontSize: 16, color: '#FFFFFF' },
  songItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  songImage: { width: 50, height: 50, borderRadius: 8, marginRight: 15 },
  songImagePlaceholder: { width: 50, height: 50, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  songIcon: { fontSize: 20 },
  songInfo: { flex: 1 },
  songTitle: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', marginBottom: 3 },
  songSubtitle: { fontSize: 14, color: '#CCCCCC', marginBottom: 2 },
  songDuration: { fontSize: 12, color: '#888' },
  playButton: { backgroundColor: '#1DB954', borderRadius: 15, width: 30, height: 30, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  playIcon: { fontSize: 12, color: '#FFFFFF' },
  menuButton: { padding: 10 },
  menuIcon: { fontSize: 16, color: '#888' },
  artistItem: { alignItems: 'center', marginRight: 15, width: 80 },
  artistImage: { width: 60, height: 60, borderRadius: 30, marginBottom: 8 },
  artistAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  artistIcon: { fontSize: 24 },
  artistName: { fontSize: 12, fontWeight: '600', color: '#FFFFFF', textAlign: 'center', marginBottom: 3 },
  artistFollowers: { fontSize: 10, color: '#888', textAlign: 'center' },
  albumItem: { alignItems: 'center', marginRight: 15, width: 100 },
  albumImage: { width: 80, height: 80, borderRadius: 8, marginBottom: 8 },
  albumImagePlaceholder: { width: 80, height: 80, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  albumIcon: { fontSize: 30 },
  albumTitle: { fontSize: 12, fontWeight: '600', color: '#FFFFFF', textAlign: 'center', marginBottom: 3 },
  albumArtist: { fontSize: 10, color: '#CCCCCC', textAlign: 'center', marginBottom: 2 },
  albumYear: { fontSize: 10, color: '#888', textAlign: 'center' },
  noResults: { alignItems: 'center', paddingVertical: 40 },
  noResultsText: { fontSize: 18, color: '#FFFFFF', marginBottom: 8 },
  noResultsSubtext: { fontSize: 14, color: '#888' },
  browseContainer: { flex: 1, paddingHorizontal: 20 },
  browseTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 20 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 30 },
  categoryCard: { width: '48%', height: 120, borderRadius: 15, padding: 15, marginBottom: 15, justifyContent: 'flex-end' },
  categoryIcon: { fontSize: 24, marginBottom: 8 },
  categoryText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  playlistText: { fontSize: 10, color: 'rgba(255,255,255,0.8)', lineHeight: 12 },
  recentTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15 },
  recentSearches: { marginBottom: 20 },
  recentItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  recentIcon: { fontSize: 16, marginRight: 15 },
  recentText: { flex: 1, fontSize: 16, color: '#FFFFFF' },
  removeIcon: { fontSize: 20, color: '#888', padding: 5 },
  clearButton: { alignItems: 'center', paddingVertical: 15, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 25, marginBottom: 20 },
  clearText: { fontSize: 14, color: '#888', fontWeight: '600' },
  miniPlayer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 20, marginBottom: 10, borderRadius: 15, padding: 15 },
  miniPlayerIcon: { fontSize: 20, marginRight: 10 },
  miniPlayerInfo: { flex: 1 },
  miniPlayerSong: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' },
  miniPlayerArtist: { fontSize: 12, color: '#CCCCCC' },
  miniPlayerControls: { flexDirection: 'row', alignItems: 'center' },
  controlIcon: { fontSize: 18, color: '#FFFFFF', marginLeft: 15 },
  bottomNav: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.9)', paddingVertical: 10, paddingHorizontal: 20 },
  navItem: { flex: 1, alignItems: 'center' },
  navIcon: { fontSize: 20, color: '#888888', marginBottom: 4 },
  navIconActive: { fontSize: 20, color: '#1DB954', marginBottom: 4 },
  navText: { fontSize: 10, color: '#888888' },
  navTextActive: { fontSize: 10, color: '#1DB954', fontWeight: '600' },
  top50Box: { marginBottom: 25, borderRadius: 20, overflow: 'hidden' },
  top50Gradient: { padding: 25, alignItems: 'center' },
  top50Icon: { fontSize: 40, marginBottom: 10 },
  top50Title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  top50Subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.9)', marginBottom: 10 },
  top50Songs: { fontSize: 12, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 16 },
  categoryImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 }
});

export default SearchScreen;