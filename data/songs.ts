export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  mood: string[];
  weather: string[];
  coverUrl: string;
  previewUrl: string;
  duration: number;
}

// Using picsum.photos for cover art placeholders and pixabay/freesound style URLs
// In production, these would be real royalty-free music URLs
const COVER_BASE = 'https://picsum.photos/seed';

export const songs: Song[] = [
  // POP
  { id: '1', title: 'Sunshine Vibes', artist: 'Solar Wave', genre: 'pop', mood: ['happy', 'energetic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song1/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 212 },
  { id: '2', title: 'Dancing in the Light', artist: 'Neon Pulse', genre: 'pop', mood: ['happy', 'energetic'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song2/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 198 },
  { id: '3', title: 'Feel the Beat', artist: 'Crystal Clear', genre: 'pop', mood: ['happy', 'energetic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song3/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 225 },
  { id: '4', title: 'Summer Love', artist: 'Tropical Breeze', genre: 'pop', mood: ['happy', 'romantic'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song4/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 195 },
  { id: '5', title: 'Lost in You', artist: 'Echo Hearts', genre: 'pop', mood: ['romantic', 'happy'], weather: ['clear', 'night'], coverUrl: `${COVER_BASE}/song5/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 210 },
  { id: '6', title: 'City Nights', artist: 'Urban Flow', genre: 'pop', mood: ['energetic', 'happy'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song6/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 185 },
  { id: '7', title: 'Golden Hour', artist: 'Amber Sky', genre: 'pop', mood: ['romantic', 'relaxed'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song7/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 230 },
  { id: '8', title: 'Midnight Drive', artist: 'Velvet Moon', genre: 'pop', mood: ['thoughtful', 'romantic'], weather: ['night'], coverUrl: `${COVER_BASE}/song8/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 245 },
  { id: '9', title: 'Heartbeat', artist: 'Pulse', genre: 'pop', mood: ['energetic', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song9/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 200 },
  { id: '10', title: 'Starlight', artist: 'Nova', genre: 'pop', mood: ['romantic', 'thoughtful'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song10/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 218 },

  // ROCK
  { id: '11', title: 'Thunder Road', artist: 'Storm Riders', genre: 'rock', mood: ['energetic', 'angry'], weather: ['stormy', 'cloudy'], coverUrl: `${COVER_BASE}/song11/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 262 },
  { id: '12', title: 'Breaking Free', artist: 'Rebel Soul', genre: 'rock', mood: ['energetic', 'angry'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song12/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 278 },
  { id: '13', title: 'Electric Storm', artist: 'Volt', genre: 'rock', mood: ['energetic', 'angry'], weather: ['stormy', 'rainy'], coverUrl: `${COVER_BASE}/song13/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 295 },
  { id: '14', title: 'Highway Anthem', artist: 'Road Warriors', genre: 'rock', mood: ['energetic', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song14/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 240 },
  { id: '15', title: 'Wildfire', artist: 'Blaze', genre: 'rock', mood: ['angry', 'energetic'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song15/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 255 },
  { id: '16', title: 'Echoes of Yesterday', artist: 'Faded Glory', genre: 'rock', mood: ['thoughtful', 'sad'], weather: ['cloudy', 'foggy'], coverUrl: `${COVER_BASE}/song16/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 310 },
  { id: '17', title: 'Burning Bridges', artist: 'Ignite', genre: 'rock', mood: ['angry'], weather: ['stormy', 'night'], coverUrl: `${COVER_BASE}/song17/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 268 },
  { id: '18', title: 'Revolution', artist: 'Phoenix Rise', genre: 'rock', mood: ['energetic', 'angry'], weather: ['cloudy', 'stormy'], coverUrl: `${COVER_BASE}/song18/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 285 },

  // JAZZ
  { id: '19', title: 'Rainy Café', artist: 'Blue Note Trio', genre: 'jazz', mood: ['relaxed', 'romantic'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song19/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 320 },
  { id: '20', title: 'Smooth Evening', artist: 'Velvet Jazz', genre: 'jazz', mood: ['relaxed', 'romantic'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song20/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 290 },
  { id: '21', title: 'Autumn Leaves', artist: 'Jazz Collective', genre: 'jazz', mood: ['thoughtful', 'romantic'], weather: ['cloudy', 'foggy'], coverUrl: `${COVER_BASE}/song21/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 345 },
  { id: '22', title: 'Midnight Blues', artist: 'Shadow Quartet', genre: 'jazz', mood: ['sad', 'thoughtful'], weather: ['night', 'rainy'], coverUrl: `${COVER_BASE}/song22/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 275 },
  { id: '23', title: 'Swing Time', artist: 'Happy Feet Band', genre: 'jazz', mood: ['happy', 'energetic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song23/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 235 },
  { id: '24', title: 'Blue Moon Serenade', artist: 'Luna Jazz', genre: 'jazz', mood: ['romantic', 'relaxed'], weather: ['night'], coverUrl: `${COVER_BASE}/song24/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 305 },
  { id: '25', title: 'Coffee & Jazz', artist: 'Morning Brew', genre: 'jazz', mood: ['relaxed', 'happy'], weather: ['cloudy', 'rainy'], coverUrl: `${COVER_BASE}/song25/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 260 },

  // LOFI
  { id: '26', title: 'Chill Beats', artist: 'Lofi Dreamer', genre: 'lofi', mood: ['relaxed', 'thoughtful'], weather: ['rainy', 'cloudy', 'night'], coverUrl: `${COVER_BASE}/song26/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 180 },
  { id: '27', title: 'Study Session', artist: 'Calm Waves', genre: 'lofi', mood: ['relaxed', 'thoughtful'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song27/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 195 },
  { id: '28', title: 'Rainy Window', artist: 'Lofi Cat', genre: 'lofi', mood: ['relaxed', 'sad'], weather: ['rainy', 'foggy'], coverUrl: `${COVER_BASE}/song28/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 210 },
  { id: '29', title: 'Late Night Thoughts', artist: 'Moon Beats', genre: 'lofi', mood: ['thoughtful', 'relaxed'], weather: ['night'], coverUrl: `${COVER_BASE}/song29/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 175 },
  { id: '30', title: 'Snowy Dreams', artist: 'Frost Beats', genre: 'lofi', mood: ['relaxed', 'thoughtful'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song30/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 200 },
  { id: '31', title: 'Cozy Corner', artist: 'Warm Vibes', genre: 'lofi', mood: ['relaxed', 'happy'], weather: ['cloudy', 'snowy', 'rainy'], coverUrl: `${COVER_BASE}/song31/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 188 },
  { id: '32', title: 'Sunset Lofi', artist: 'Golden Hour Beats', genre: 'lofi', mood: ['relaxed', 'romantic'], weather: ['clear', 'sunny'], coverUrl: `${COVER_BASE}/song32/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 220 },
  { id: '33', title: 'Foggy Morning', artist: 'Haze Beats', genre: 'lofi', mood: ['thoughtful', 'relaxed'], weather: ['foggy', 'cloudy'], coverUrl: `${COVER_BASE}/song33/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 192 },

  // EDM / DANCE
  { id: '34', title: 'Drop the Sun', artist: 'Bass Horizon', genre: 'edm', mood: ['energetic', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song34/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 215 },
  { id: '35', title: 'Night Rave', artist: 'Neon Lights', genre: 'edm', mood: ['energetic'], weather: ['night'], coverUrl: `${COVER_BASE}/song35/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 245 },
  { id: '36', title: 'Electric Dreams', artist: 'Synth Wave', genre: 'edm', mood: ['energetic', 'happy'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song36/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 230 },
  { id: '37', title: 'Summer Festival', artist: 'DJ Sunshine', genre: 'dance', mood: ['happy', 'energetic'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song37/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 255 },
  { id: '38', title: 'Pulse', artist: 'Frequency', genre: 'edm', mood: ['energetic'], weather: ['stormy', 'night'], coverUrl: `${COVER_BASE}/song38/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 270 },
  { id: '39', title: 'Dance Floor', artist: 'Groove Machine', genre: 'dance', mood: ['happy', 'energetic'], weather: ['sunny', 'clear', 'night'], coverUrl: `${COVER_BASE}/song39/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 220 },
  { id: '40', title: 'Bassline', artist: 'Sub Zero', genre: 'edm', mood: ['energetic', 'angry'], weather: ['stormy', 'night'], coverUrl: `${COVER_BASE}/song40/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 240 },

  // ACOUSTIC / FOLK
  { id: '41', title: 'Morning Dew', artist: 'Acoustic Soul', genre: 'acoustic', mood: ['relaxed', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song41/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 205 },
  { id: '42', title: 'Rainy Afternoon', artist: 'Gentle Strings', genre: 'acoustic', mood: ['sad', 'thoughtful'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song42/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 235 },
  { id: '43', title: 'Campfire Tales', artist: 'Forest Folk', genre: 'folk', mood: ['relaxed', 'happy'], weather: ['clear', 'cloudy'], coverUrl: `${COVER_BASE}/song43/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 248 },
  { id: '44', title: 'Wanderer', artist: 'Nomad', genre: 'folk', mood: ['thoughtful', 'relaxed'], weather: ['cloudy', 'foggy'], coverUrl: `${COVER_BASE}/song44/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 260 },
  { id: '45', title: 'Broken Strings', artist: 'Tearful Guitar', genre: 'acoustic', mood: ['sad'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song45/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 225 },
  { id: '46', title: 'Whisper of Wind', artist: 'Nature Sound', genre: 'folk', mood: ['relaxed', 'thoughtful'], weather: ['cloudy', 'foggy', 'snowy'], coverUrl: `${COVER_BASE}/song46/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 280 },
  { id: '47', title: 'Homecoming', artist: 'Traveler', genre: 'folk', mood: ['happy', 'thoughtful'], weather: ['sunny', 'clear', 'cloudy'], coverUrl: `${COVER_BASE}/song47/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 242 },
  { id: '48', title: 'Tears in the Rain', artist: 'Melancholy', genre: 'acoustic', mood: ['sad', 'romantic'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song48/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 215 },

  // INDIE
  { id: '49', title: 'Daydream', artist: 'Cloud Nine', genre: 'indie', mood: ['thoughtful', 'relaxed'], weather: ['cloudy', 'foggy'], coverUrl: `${COVER_BASE}/song49/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 228 },
  { id: '50', title: 'Painted Skies', artist: 'Color Theory', genre: 'indie', mood: ['happy', 'romantic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song50/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 215 },
  { id: '51', title: 'Fading Light', artist: 'Twilight', genre: 'indie', mood: ['sad', 'thoughtful'], weather: ['cloudy', 'night'], coverUrl: `${COVER_BASE}/song51/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 240 },
  { id: '52', title: 'Paper Planes', artist: 'Wind Chaser', genre: 'indie', mood: ['happy', 'relaxed'], weather: ['sunny', 'clear', 'cloudy'], coverUrl: `${COVER_BASE}/song52/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 198 },
  { id: '53', title: 'Neon Shadows', artist: 'Indie Glow', genre: 'indie', mood: ['thoughtful', 'energetic'], weather: ['night', 'cloudy'], coverUrl: `${COVER_BASE}/song53/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 255 },
  { id: '54', title: 'Snow Globe', artist: 'Winter Indie', genre: 'indie', mood: ['relaxed', 'romantic'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song54/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 210 },
  { id: '55', title: 'Fog City', artist: 'Mist Walker', genre: 'indie', mood: ['thoughtful'], weather: ['foggy', 'cloudy'], coverUrl: `${COVER_BASE}/song55/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 232 },

  // CLASSICAL
  { id: '56', title: 'Winter Sonata', artist: 'Piano Dreams', genre: 'classical', mood: ['sad', 'thoughtful'], weather: ['snowy', 'cloudy'], coverUrl: `${COVER_BASE}/song56/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 360 },
  { id: '57', title: 'Spring Waltz', artist: 'Orchestra Bloom', genre: 'classical', mood: ['happy', 'romantic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song57/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 340 },
  { id: '58', title: 'Moonlight Requiem', artist: 'Nocturne', genre: 'classical', mood: ['sad', 'thoughtful'], weather: ['night', 'rainy'], coverUrl: `${COVER_BASE}/song58/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 385 },
  { id: '59', title: 'Gentle Rain', artist: 'Symphony of Nature', genre: 'classical', mood: ['relaxed', 'romantic'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song59/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 295 },
  { id: '60', title: 'Storm Symphony', artist: 'Tempest Ensemble', genre: 'classical', mood: ['energetic', 'angry'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song60/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 420 },
  { id: '61', title: 'Foggy Elegy', artist: 'Mist Strings', genre: 'classical', mood: ['thoughtful', 'sad'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song61/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 310 },

  // AMBIENT
  { id: '62', title: 'Ocean of Calm', artist: 'Ambient Drift', genre: 'ambient', mood: ['relaxed'], weather: ['clear', 'night'], coverUrl: `${COVER_BASE}/song62/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 350 },
  { id: '63', title: 'Northern Lights', artist: 'Aurora Sound', genre: 'ambient', mood: ['relaxed', 'thoughtful'], weather: ['snowy', 'night'], coverUrl: `${COVER_BASE}/song63/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 380 },
  { id: '64', title: 'Deep Space', artist: 'Cosmic Ambient', genre: 'ambient', mood: ['thoughtful', 'relaxed'], weather: ['night'], coverUrl: `${COVER_BASE}/song64/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 400 },
  { id: '65', title: 'Rain Whisper', artist: 'Water Sound', genre: 'ambient', mood: ['relaxed', 'sad'], weather: ['rainy', 'foggy'], coverUrl: `${COVER_BASE}/song65/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 320 },
  { id: '66', title: 'Snowfall', artist: 'Winter Ambient', genre: 'ambient', mood: ['relaxed', 'thoughtful'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song66/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 360 },
  { id: '67', title: 'Misty Forest', artist: 'Nature Ambient', genre: 'ambient', mood: ['thoughtful', 'relaxed'], weather: ['foggy', 'cloudy'], coverUrl: `${COVER_BASE}/song67/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 340 },

  // R&B / SOUL
  { id: '68', title: 'Silky Night', artist: 'Soul Sister', genre: 'r&b', mood: ['romantic', 'relaxed'], weather: ['night'], coverUrl: `${COVER_BASE}/song68/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 225 },
  { id: '69', title: 'Groove & Love', artist: 'Smooth Operator', genre: 'r&b', mood: ['romantic', 'happy'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song69/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 240 },
  { id: '70', title: 'Sunday Morning', artist: 'Soul Kitchen', genre: 'soul', mood: ['happy', 'relaxed'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song70/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 258 },
  { id: '71', title: 'Candlelight', artist: 'R&B Whisper', genre: 'r&b', mood: ['romantic'], weather: ['night', 'rainy'], coverUrl: `${COVER_BASE}/song71/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 215 },
  { id: '72', title: 'Heartache', artist: 'Soul Tears', genre: 'soul', mood: ['sad', 'romantic'], weather: ['rainy', 'night'], coverUrl: `${COVER_BASE}/song72/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 248 },
  { id: '73', title: 'Funky Town', artist: 'Groove Master', genre: 'funk', mood: ['happy', 'energetic'], weather: ['sunny', 'night'], coverUrl: `${COVER_BASE}/song73/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 232 },

  // ELECTRONIC
  { id: '74', title: 'Digital Rain', artist: 'Cyber Wave', genre: 'electronic', mood: ['energetic', 'thoughtful'], weather: ['rainy', 'night'], coverUrl: `${COVER_BASE}/song74/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 265 },
  { id: '75', title: 'Frozen Circuit', artist: 'Ice Synth', genre: 'electronic', mood: ['energetic', 'thoughtful'], weather: ['snowy', 'foggy'], coverUrl: `${COVER_BASE}/song75/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 280 },
  { id: '76', title: 'Storm Protocol', artist: 'Glitch Storm', genre: 'electronic', mood: ['energetic', 'angry'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song76/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 245 },
  { id: '77', title: 'Synthwave Sunset', artist: 'Retro Future', genre: 'electronic', mood: ['happy', 'energetic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song77/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 230 },
  { id: '78', title: 'Cloud Computing', artist: 'Data Flow', genre: 'electronic', mood: ['thoughtful', 'relaxed'], weather: ['cloudy'], coverUrl: `${COVER_BASE}/song78/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 255 },

  // HIP-HOP
  { id: '79', title: 'Street Lights', artist: 'Urban Poet', genre: 'hip-hop', mood: ['energetic', 'thoughtful'], weather: ['night', 'cloudy'], coverUrl: `${COVER_BASE}/song79/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 220 },
  { id: '80', title: 'Rain Flow', artist: 'Lyric Storm', genre: 'hip-hop', mood: ['energetic', 'angry'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song80/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 235 },
  { id: '81', title: 'Gold Chain Sunrise', artist: 'MC Shine', genre: 'hip-hop', mood: ['happy', 'energetic'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song81/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 210 },
  { id: '82', title: 'Concrete Jungle', artist: 'Metro Beats', genre: 'hip-hop', mood: ['energetic', 'angry'], weather: ['cloudy', 'stormy'], coverUrl: `${COVER_BASE}/song82/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 245 },
  { id: '83', title: 'Chill Hop Vibes', artist: 'Mellow MC', genre: 'hip-hop', mood: ['relaxed', 'happy'], weather: ['clear', 'sunny'], coverUrl: `${COVER_BASE}/song83/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 200 },

  // BLUES
  { id: '84', title: 'Stormy Monday', artist: 'Blues Walker', genre: 'blues', mood: ['sad', 'thoughtful'], weather: ['rainy', 'stormy'], coverUrl: `${COVER_BASE}/song84/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 295 },
  { id: '85', title: 'Highway Blues', artist: 'Delta Runner', genre: 'blues', mood: ['sad', 'relaxed'], weather: ['cloudy'], coverUrl: `${COVER_BASE}/song85/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 310 },
  { id: '86', title: 'Midnight Train', artist: 'Blues Night', genre: 'blues', mood: ['sad', 'romantic'], weather: ['night', 'stormy'], coverUrl: `${COVER_BASE}/song86/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 275 },
  { id: '87', title: 'Rainy Day Blues', artist: 'Wet Guitar', genre: 'blues', mood: ['sad'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song87/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 280 },

  // METAL
  { id: '88', title: 'Thunder God', artist: 'Iron Storm', genre: 'metal', mood: ['angry', 'energetic'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song88/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 315 },
  { id: '89', title: 'Frozen Rage', artist: 'Blizzard Metal', genre: 'metal', mood: ['angry', 'energetic'], weather: ['snowy', 'stormy'], coverUrl: `${COVER_BASE}/song89/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 335 },
  { id: '90', title: 'Dark Clouds', artist: 'Shadow Forge', genre: 'metal', mood: ['angry'], weather: ['cloudy', 'stormy'], coverUrl: `${COVER_BASE}/song90/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 290 },
  { id: '91', title: 'Earthquake', artist: 'Ground Zero', genre: 'metal', mood: ['angry', 'energetic'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song91/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 305 },

  // PUNK
  { id: '92', title: 'Rebel Yell', artist: 'Anarchy Kids', genre: 'punk', mood: ['angry', 'energetic'], weather: ['stormy', 'cloudy'], coverUrl: `${COVER_BASE}/song92/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 175 },
  { id: '93', title: 'No Rules', artist: 'Riot Act', genre: 'punk', mood: ['angry', 'energetic'], weather: ['sunny', 'stormy'], coverUrl: `${COVER_BASE}/song93/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 165 },
  { id: '94', title: 'Fast Lane', artist: 'Speed Demon', genre: 'punk', mood: ['energetic'], weather: ['clear', 'sunny'], coverUrl: `${COVER_BASE}/song94/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 155 },

  // ALTERNATIVE / GRUNGE
  { id: '95', title: 'Grey Skies', artist: 'Alternative Rain', genre: 'alternative', mood: ['thoughtful', 'sad'], weather: ['cloudy', 'rainy'], coverUrl: `${COVER_BASE}/song95/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 268 },
  { id: '96', title: 'Flannel Dreams', artist: 'Grunge Wave', genre: 'grunge', mood: ['angry', 'sad'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song96/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 285 },
  { id: '97', title: 'Foggy Memories', artist: 'Alt Echo', genre: 'alternative', mood: ['thoughtful', 'sad'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song97/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 252 },
  { id: '98', title: 'Storm Chaser', artist: 'Grunge Thunder', genre: 'grunge', mood: ['angry', 'energetic'], weather: ['stormy', 'foggy'], coverUrl: `${COVER_BASE}/song98/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 275 },

  // POST-ROCK
  { id: '99', title: 'Endless Horizon', artist: 'Post Gravity', genre: 'post-rock', mood: ['thoughtful', 'relaxed'], weather: ['cloudy', 'foggy'], coverUrl: `${COVER_BASE}/song99/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 420 },
  { id: '100', title: 'After the Storm', artist: 'Calm After', genre: 'post-rock', mood: ['thoughtful', 'relaxed'], weather: ['stormy', 'cloudy'], coverUrl: `${COVER_BASE}/song100/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 380 },
  { id: '101', title: 'Mountain Echo', artist: 'Peak Sound', genre: 'post-rock', mood: ['thoughtful'], weather: ['clear', 'foggy', 'snowy'], coverUrl: `${COVER_BASE}/song101/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 395 },
  { id: '102', title: 'Silent Snow', artist: 'White Noise', genre: 'post-rock', mood: ['thoughtful', 'sad'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song102/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 365 },

  // DREAM-POP
  { id: '103', title: 'Pastel Skies', artist: 'Dream Weaver', genre: 'dream-pop', mood: ['relaxed', 'romantic'], weather: ['foggy', 'cloudy'], coverUrl: `${COVER_BASE}/song103/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 245 },
  { id: '104', title: 'Floating', artist: 'Ethereal Bloom', genre: 'dream-pop', mood: ['relaxed', 'thoughtful'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song104/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 258 },
  { id: '105', title: 'Haze', artist: 'Shimmer', genre: 'dream-pop', mood: ['romantic', 'relaxed'], weather: ['foggy', 'cloudy', 'night'], coverUrl: `${COVER_BASE}/song105/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 235 },

  // REGGAE / BOSSA NOVA
  { id: '106', title: 'Island Breeze', artist: 'Reggae Sun', genre: 'reggae', mood: ['happy', 'relaxed'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song106/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 248 },
  { id: '107', title: 'Beach Vibes', artist: 'Tropical Dub', genre: 'reggae', mood: ['relaxed', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song107/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 265 },
  { id: '108', title: 'Rio Sunset', artist: 'Bossa Dreams', genre: 'bossa-nova', mood: ['relaxed', 'romantic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song108/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 232 },
  { id: '109', title: 'Café do Brasil', artist: 'Bossa Beat', genre: 'bossa-nova', mood: ['happy', 'relaxed'], weather: ['sunny', 'rainy'], coverUrl: `${COVER_BASE}/song109/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 218 },

  // DISCO / FUNK
  { id: '110', title: 'Disco Fever', artist: 'Glitter Ball', genre: 'disco', mood: ['happy', 'energetic'], weather: ['night', 'sunny'], coverUrl: `${COVER_BASE}/song110/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 242 },
  { id: '111', title: 'Get Up & Dance', artist: 'Funk Machine', genre: 'funk', mood: ['happy', 'energetic'], weather: ['sunny', 'night'], coverUrl: `${COVER_BASE}/song111/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 228 },
  { id: '112', title: 'Groove Tonight', artist: 'Night Funk', genre: 'funk', mood: ['energetic', 'happy'], weather: ['night'], coverUrl: `${COVER_BASE}/song112/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 255 },

  // More varied songs to fill out combinations
  { id: '113', title: 'Rainy Romance', artist: 'Love Drop', genre: 'r&b', mood: ['romantic', 'sad'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song113/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 228 },
  { id: '114', title: 'Sunny Side Up', artist: 'Morning Pop', genre: 'pop', mood: ['happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song114/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 195 },
  { id: '115', title: 'Cloudy Thoughts', artist: 'Grey Mind', genre: 'indie', mood: ['thoughtful', 'sad'], weather: ['cloudy'], coverUrl: `${COVER_BASE}/song115/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 232 },
  { id: '116', title: 'Blizzard Beat', artist: 'Snow Storm', genre: 'electronic', mood: ['energetic'], weather: ['snowy', 'stormy'], coverUrl: `${COVER_BASE}/song116/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 245 },
  { id: '117', title: 'Angry Clouds', artist: 'Thunder Punk', genre: 'punk', mood: ['angry'], weather: ['cloudy', 'stormy'], coverUrl: `${COVER_BASE}/song117/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 170 },
  { id: '118', title: 'Snow Angel', artist: 'Crystal Voice', genre: 'indie', mood: ['romantic', 'relaxed'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song118/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 225 },
  { id: '119', title: 'Night Jazz Walk', artist: 'Cool Cat', genre: 'jazz', mood: ['relaxed', 'romantic'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song119/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 285 },
  { id: '120', title: 'Stormy Seas', artist: 'Ocean Metal', genre: 'metal', mood: ['angry', 'energetic'], weather: ['stormy', 'rainy'], coverUrl: `${COVER_BASE}/song120/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 320 },
  { id: '121', title: 'Happy Rain', artist: 'Puddle Jump', genre: 'pop', mood: ['happy'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song121/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 198 },
  { id: '122', title: 'Foggy Blues', artist: 'Haze Guitar', genre: 'blues', mood: ['sad', 'thoughtful'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song122/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 275 },
  { id: '123', title: 'Winter Lo-fi', artist: 'Cozy Beats', genre: 'lofi', mood: ['relaxed'], weather: ['snowy', 'cloudy'], coverUrl: `${COVER_BASE}/song123/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 185 },
  { id: '124', title: 'Romantic Fog', artist: 'Mist & Love', genre: 'dream-pop', mood: ['romantic'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song124/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 248 },
  { id: '125', title: 'Clear Mind', artist: 'Zen Master', genre: 'ambient', mood: ['relaxed', 'thoughtful'], weather: ['clear'], coverUrl: `${COVER_BASE}/song125/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 340 },
  { id: '126', title: 'Energy Burst', artist: 'Power Pop', genre: 'pop', mood: ['energetic'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song126/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 205 },
  { id: '127', title: 'Angry Night', artist: 'Dark Beat', genre: 'electronic', mood: ['angry'], weather: ['night', 'stormy'], coverUrl: `${COVER_BASE}/song127/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 260 },
  { id: '128', title: 'Snowy Romance', artist: 'Winter Kiss', genre: 'jazz', mood: ['romantic'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song128/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 278 },
  { id: '129', title: 'Summer Pop', artist: 'Beach Boys Club', genre: 'pop', mood: ['happy', 'energetic'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song129/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 192 },
  { id: '130', title: 'Rainy Lofi', artist: 'Drop Beats', genre: 'lofi', mood: ['relaxed', 'sad'], weather: ['rainy'], coverUrl: `${COVER_BASE}/song130/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 195 },
  { id: '131', title: 'Thunder Rock', artist: 'Lightning Band', genre: 'rock', mood: ['energetic', 'angry'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song131/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 272 },
  { id: '132', title: 'Peaceful Snow', artist: 'White Calm', genre: 'classical', mood: ['relaxed'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song132/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 315 },
  { id: '133', title: 'Cloudy Indie', artist: 'Overcast', genre: 'indie', mood: ['thoughtful', 'relaxed'], weather: ['cloudy'], coverUrl: `${COVER_BASE}/song133/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 228 },
  { id: '134', title: 'Night Soul', artist: 'Midnight Soul', genre: 'soul', mood: ['romantic', 'relaxed'], weather: ['night'], coverUrl: `${COVER_BASE}/song134/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 245 },
  { id: '135', title: 'Fog Dance', artist: 'Electronic Mist', genre: 'electronic', mood: ['energetic', 'thoughtful'], weather: ['foggy'], coverUrl: `${COVER_BASE}/song135/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 238 },
  { id: '136', title: 'Happy Acoustic', artist: 'Sunny Guitar', genre: 'acoustic', mood: ['happy', 'relaxed'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song136/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 210 },
  { id: '137', title: 'Sad Piano', artist: 'Tear Drop Keys', genre: 'classical', mood: ['sad'], weather: ['rainy', 'cloudy', 'snowy'], coverUrl: `${COVER_BASE}/song137/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 285 },
  { id: '138', title: 'Energetic Morning', artist: 'Rise & Shine', genre: 'pop', mood: ['energetic', 'happy'], weather: ['sunny'], coverUrl: `${COVER_BASE}/song138/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 188 },
  { id: '139', title: 'Angry Grunge', artist: 'Rage Machine', genre: 'grunge', mood: ['angry'], weather: ['rainy', 'stormy', 'cloudy'], coverUrl: `${COVER_BASE}/song139/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 265 },
  { id: '140', title: 'Romantic Night', artist: 'Love Under Stars', genre: 'r&b', mood: ['romantic'], weather: ['night', 'clear'], coverUrl: `${COVER_BASE}/song140/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: 235 },
  { id: '141', title: 'Relaxed Reggae', artist: 'Chill Island', genre: 'reggae', mood: ['relaxed'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song141/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', duration: 252 },
  { id: '142', title: 'Stormy Blues', artist: 'Electric Storm Blues', genre: 'blues', mood: ['sad', 'angry'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song142/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', duration: 298 },
  { id: '143', title: 'Foggy Folk', artist: 'Mountain Mist', genre: 'folk', mood: ['thoughtful', 'sad'], weather: ['foggy', 'cloudy'], coverUrl: `${COVER_BASE}/song143/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: 268 },
  { id: '144', title: 'Night EDM', artist: 'Club Night', genre: 'edm', mood: ['energetic'], weather: ['night'], coverUrl: `${COVER_BASE}/song144/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', duration: 240 },
  { id: '145', title: 'Snowy Ambient', artist: 'Frost Atmosphere', genre: 'ambient', mood: ['relaxed', 'thoughtful'], weather: ['snowy'], coverUrl: `${COVER_BASE}/song145/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 355 },
  { id: '146', title: 'Happy Folk', artist: 'Sunny Fiddle', genre: 'folk', mood: ['happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song146/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 215 },
  { id: '147', title: 'Dark Electronic', artist: 'Shadow Circuit', genre: 'electronic', mood: ['angry', 'thoughtful'], weather: ['night', 'stormy'], coverUrl: `${COVER_BASE}/song147/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 270 },
  { id: '148', title: 'Cloudy Jazz', artist: 'Grey Note', genre: 'jazz', mood: ['thoughtful', 'relaxed'], weather: ['cloudy'], coverUrl: `${COVER_BASE}/song148/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 288 },
  { id: '149', title: 'Romantic Classical', artist: 'Love Strings', genre: 'classical', mood: ['romantic'], weather: ['snowy', 'clear', 'night'], coverUrl: `${COVER_BASE}/song149/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: 348 },
  { id: '150', title: 'Energetic Funk', artist: 'Bass Groove', genre: 'funk', mood: ['energetic', 'happy'], weather: ['sunny', 'clear'], coverUrl: `${COVER_BASE}/song150/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', duration: 225 },
  { id: '151', title: 'Sad Indie', artist: 'Lonely Guitar', genre: 'indie', mood: ['sad'], weather: ['rainy', 'cloudy'], coverUrl: `${COVER_BASE}/song151/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', duration: 238 },
  { id: '152', title: 'Post Rock Dreams', artist: 'Horizon Line', genre: 'post-rock', mood: ['thoughtful', 'relaxed'], weather: ['foggy', 'night'], coverUrl: `${COVER_BASE}/song152/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: 405 },
  { id: '153', title: 'Hardcore Storm', artist: 'Fury', genre: 'hardcore', mood: ['angry', 'energetic'], weather: ['stormy'], coverUrl: `${COVER_BASE}/song153/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', duration: 195 },
  { id: '154', title: 'Bossa Nova Rain', artist: 'Tropical Rain', genre: 'bossa-nova', mood: ['relaxed', 'happy'], weather: ['rainy', 'sunny'], coverUrl: `${COVER_BASE}/song154/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: 225 },
  { id: '155', title: 'Dream Pop Night', artist: 'Stargazer', genre: 'dream-pop', mood: ['romantic', 'thoughtful'], weather: ['night'], coverUrl: `${COVER_BASE}/song155/300/300`, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', duration: 242 },
];
