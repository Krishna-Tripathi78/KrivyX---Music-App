// Music API Service for comprehensive search
const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const DEEZER_API_BASE = 'https://api.deezer.com';
const ITUNES_API_BASE = 'https://itunes.apple.com';

export const MusicAPI = {
  // Search songs across multiple APIs
  searchSongs: async (query, limit = 100) => {
    try {
      const results = await Promise.allSettled([
        searchSpotify(query, limit),
        searchDeezer(query, limit),
        searchiTunes(query, limit)
      ]);

      const allSongs = [];
      results.forEach(result => {
        if (result.status === 'fulfilled' && result.value) {
          allSongs.push(...result.value);
        }
      });

      // Remove duplicates and return
      return removeDuplicates(allSongs);
    } catch (error) {
      console.error('Music API Error:', error);
      return getFallbackData(query);
    }
  },

  // Search artists
  searchArtists: async (query, limit = 20) => {
    try {
      const [deezerArtists, itunesArtists] = await Promise.allSettled([
        searchDeezerArtists(query, limit),
        searchiTunesArtists(query, limit)
      ]);

      const allArtists = [];
      if (deezerArtists.status === 'fulfilled') allArtists.push(...deezerArtists.value);
      if (itunesArtists.status === 'fulfilled') allArtists.push(...itunesArtists.value);

      return removeDuplicateArtists(allArtists);
    } catch (error) {
      console.error('Artist API Error:', error);
      return [];
    }
  },

  // Search albums
  searchAlbums: async (query, limit = 20) => {
    try {
      const [deezerAlbums, itunesAlbums] = await Promise.allSettled([
        searchDeezerAlbums(query, limit),
        searchiTunesAlbums(query, limit)
      ]);

      const allAlbums = [];
      if (deezerAlbums.status === 'fulfilled') allAlbums.push(...deezerAlbums.value);
      if (itunesAlbums.status === 'fulfilled') allAlbums.push(...itunesAlbums.value);

      return removeDuplicateAlbums(allAlbums);
    } catch (error) {
      console.error('Album API Error:', error);
      return [];
    }
  },

  // Get top trending songs
  getTopSongs: async (limit = 100) => {
    try {
      const response = await fetch(`${DEEZER_API_BASE}/chart/0/tracks?limit=${limit}`);
      const data = await response.json();
      
      return data.data?.map(track => ({
        id: `deezer_top_${track.id}`,
        title: track.title,
        artist: track.artist.name,
        album: track.album.title,
        duration: formatDuration(track.duration),
        genre: 'Popular',
        language: detectLanguage(track.title, track.artist.name),
        year: new Date().getFullYear(),
        source: 'Deezer Charts',
        albumImage: track.album.cover_medium || track.album.cover,
        artistImage: track.artist.picture_medium || track.artist.picture
      })) || getTopSongsFallback();
    } catch (error) {
      console.error('Top Songs API Error:', error);
      return getTopSongsFallback();
    }
  }
};

// Deezer API (Free, no auth required)
const searchDeezer = async (query, limit) => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await response.json();
    
    return data.data?.map(track => ({
      id: `deezer_${track.id}`,
      title: track.title,
      artist: track.artist.name,
      album: track.album.title,
      duration: formatDuration(track.duration),
      genre: 'Unknown',
      language: detectLanguage(track.title, track.artist.name),
      year: new Date(track.album.release_date || '2020').getFullYear(),
      source: 'Deezer',
      albumImage: track.album.cover_medium || track.album.cover,
      artistImage: track.artist.picture_medium || track.artist.picture
    })) || [];
  } catch (error) {
    console.error('Deezer API Error:', error);
    return [];
  }
};

// iTunes API (Free, no auth required)
const searchiTunes = async (query, limit) => {
  try {
    const response = await fetch(`${ITUNES_API_BASE}/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`);
    const data = await response.json();
    
    return data.results?.map(track => ({
      id: `itunes_${track.trackId}`,
      title: track.trackName,
      artist: track.artistName,
      album: track.collectionName,
      duration: formatDuration(track.trackTimeMillis / 1000),
      genre: track.primaryGenreName || 'Unknown',
      language: detectLanguage(track.trackName, track.artistName),
      year: new Date(track.releaseDate || '2020').getFullYear(),
      source: 'iTunes',
      albumImage: track.artworkUrl100?.replace('100x100', '300x300') || track.artworkUrl60,
      artistImage: track.artworkUrl100?.replace('100x100', '300x300') || track.artworkUrl60
    })) || [];
  } catch (error) {
    console.error('iTunes API Error:', error);
    return [];
  }
};

// Spotify API (requires token - simplified version)
const searchSpotify = async (query, limit) => {
  // Note: In production, you'd need Spotify API credentials
  // For now, return empty array
  return [];
};

// Artist search functions
const searchDeezerArtists = async (query, limit) => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/search/artist?q=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await response.json();
    
    return data.data?.map(artist => ({
      id: `deezer_artist_${artist.id}`,
      name: artist.name,
      followers: `${Math.floor(artist.nb_fan / 1000)}K`,
      genre: 'Various',
      language: detectLanguage(artist.name),
      source: 'Deezer',
      image: artist.picture_medium || artist.picture
    })) || [];
  } catch (error) {
    return [];
  }
};

const searchiTunesArtists = async (query, limit) => {
  try {
    const response = await fetch(`${ITUNES_API_BASE}/search?term=${encodeURIComponent(query)}&entity=musicArtist&limit=${limit}`);
    const data = await response.json();
    
    return data.results?.map(artist => ({
      id: `itunes_artist_${artist.artistId}`,
      name: artist.artistName,
      followers: 'N/A',
      genre: artist.primaryGenreName || 'Various',
      language: detectLanguage(artist.artistName),
      source: 'iTunes'
    })) || [];
  } catch (error) {
    return [];
  }
};

// Album search functions
const searchDeezerAlbums = async (query, limit) => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/search/album?q=${encodeURIComponent(query)}&limit=${limit}`);
    const data = await response.json();
    
    return data.data?.map(album => ({
      id: `deezer_album_${album.id}`,
      title: album.title,
      artist: album.artist.name,
      year: new Date(album.release_date || '2020').getFullYear().toString(),
      genre: 'Various',
      language: detectLanguage(album.title, album.artist.name),
      source: 'Deezer',
      image: album.cover_medium || album.cover
    })) || [];
  } catch (error) {
    return [];
  }
};

const searchiTunesAlbums = async (query, limit) => {
  try {
    const response = await fetch(`${ITUNES_API_BASE}/search?term=${encodeURIComponent(query)}&entity=album&limit=${limit}`);
    const data = await response.json();
    
    return data.results?.map(album => ({
      id: `itunes_album_${album.collectionId}`,
      title: album.collectionName,
      artist: album.artistName,
      year: new Date(album.releaseDate || '2020').getFullYear().toString(),
      genre: album.primaryGenreName || 'Various',
      language: detectLanguage(album.collectionName, album.artistName),
      source: 'iTunes'
    })) || [];
  } catch (error) {
    return [];
  }
};

// Utility functions
const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const detectLanguage = (title, artist = '') => {
  const text = `${title} ${artist}`.toLowerCase();
  
  // Hindi/Bollywood detection
  if (/[\u0900-\u097F]/.test(text) || 
      /(arijit|shreya|sonu|udit|alka|lata|kishore|mohammed|kumar|singh|bollywood)/i.test(text)) {
    return 'Hindi';
  }
  
  // Punjabi detection
  if (/(punjabi|dhillon|moose|wala|diljit|sidhu|ap|brown|munde)/i.test(text)) {
    return 'Punjabi';
  }
  
  // Tamil detection
  if (/(tamil|anirudh|dhanush|vijay|ajith|suriya|kollywood)/i.test(text)) {
    return 'Tamil';
  }
  
  // Telugu detection
  if (/(telugu|tollywood|prabhas|mahesh|allu|arjun|ram|charan)/i.test(text)) {
    return 'Telugu';
  }
  
  // Korean/K-Pop detection
  if (/(bts|blackpink|twice|red|velvet|exo|korean|kpop)/i.test(text)) {
    return 'Korean';
  }
  
  // Spanish detection
  if (/(despacito|spanish|latino|reggaeton|maluma|shakira)/i.test(text)) {
    return 'Spanish';
  }
  //english
  if (/(JustinBeaber|Daddy|Yankee)|/i.test(text)) {
    return 'English';
  }
  
  };

const removeDuplicates = (songs) => {
  const seen = new Set();
  return songs.filter(song => {
    const key = `${song.title.toLowerCase()}_${song.artist.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const removeDuplicateArtists = (artists) => {
  const seen = new Set();
  return artists.filter(artist => {
    const key = artist.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const removeDuplicateAlbums = (albums) => {
  const seen = new Set();
  return albums.filter(album => {
    const key = `${album.title.toLowerCase()}_${album.artist.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

// Top songs fallback data
const getTopSongsFallback = () => [
  { id: 3, title: 'Kesariya', artist: 'Arijit Singh', album: 'Brahmastra', duration: '4:28', genre: 'Bollywood', language: 'Hindi', year: 2022 },
  { id: 15, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', genre: 'Pop', language: 'English', year: 2020 },
  { id: 29, title: 'Brown Munde', artist: 'AP Dhillon', album: 'Brown Munde', duration: '2:47', genre: 'Punjabi Pop', language: 'Punjabi', year: 2020 },
  { id: 1, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22', genre: 'Bollywood', language: 'Hindi', year: 2013 },
  { id: 14, title: 'Shape of You', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '3:53', genre: 'Pop', language: 'English', year: 2017 },
  { id: 43, title: 'Vaathi Coming', artist: 'Anirudh Ravichander', album: 'Master', duration: '4:20', genre: 'Tamil', language: 'Tamil', year: 2021 },
  { id: 4, title: 'Raataan Lambiyan', artist: 'Tanishk Bagchi', album: 'Shershaah', duration: '4:17', genre: 'Bollywood', language: 'Hindi', year: 2021 },
  { id: 24, title: 'As It Was', artist: 'Harry Styles', album: 'Harrys House', duration: '2:47', genre: 'Pop', language: 'English', year: 2022 },
  { id: 28, title: 'Excuses', artist: 'AP Dhillon', album: 'Excuses', duration: '2:33', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021 },
  { id: 47, title: 'Naatu Naatu', artist: 'Rahul Sipligunj', album: 'RRR', duration: '4:33', genre: 'Telugu', language: 'Telugu', year: 2022 },
  { id: 39, title: 'Chale Aana', artist: 'Armann Malik', album: 'De De Pyar De', duration: '4:31', genre: 'Bollywood', language: 'Hindi', year: 2023 },
  { id: 49, title: 'Chori Kiya re Jiya', artist: 'Sonu Nigam', album: 'Dabang 3', duration: '4:48', genre: 'Bollywood', language: 'Hindi', year: 2018 },
  { id: 91, title: 'Tainu Leke', artist: 'Sonu Nigam', album: 'Mujheaey Shadi Karogi', duration: '5:48', genre: 'Bollywood', language: 'Hindi', year: 1999 }
];

// Fallback data when APIs fail
const getFallbackData = (query) => {
  const fallbackSongs = [
    { id: 1, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22', genre: 'Bollywood', language: 'Hindi', year: 2013 },
    { id: 2, title: 'Shape of You', artist: 'Ed Sheeran', album: '÷ (Divide)', duration: '3:53', genre: 'Pop', language: 'English', year: 2017 },
    { id: 3, title: 'Excuses', artist: 'AP Dhillon', album: 'Excuses', duration: '2:33', genre: 'Punjabi Pop', language: 'Punjabi', year: 2021 }
  ];
  
  return fallbackSongs.filter(song => 
    song.title.toLowerCase().includes(query.toLowerCase()) ||
    song.artist.toLowerCase().includes(query.toLowerCase())
  );
};