export type WeatherType = 'sunny' | 'clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'foggy' | 'night';
export type MoodType = 'happy' | 'sad' | 'relaxed' | 'energetic' | 'angry' | 'romantic' | 'thoughtful';

export interface MoodOption {
  id: MoodType;
  emoji: string;
  labelTr: string;
  labelEn: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { id: 'happy', emoji: '😊', labelTr: 'Mutlu', labelEn: 'Happy' },
  { id: 'sad', emoji: '😢', labelTr: 'Üzgün', labelEn: 'Sad' },
  { id: 'relaxed', emoji: '😴', labelTr: 'Rahat', labelEn: 'Relaxed' },
  { id: 'energetic', emoji: '⚡', labelTr: 'Enerjik', labelEn: 'Energetic' },
  { id: 'angry', emoji: '😠', labelTr: 'Sinirli', labelEn: 'Angry' },
  { id: 'romantic', emoji: '🥰', labelTr: 'Romantik', labelEn: 'Romantic' },
  { id: 'thoughtful', emoji: '🤔', labelTr: 'Düşünceli', labelEn: 'Thoughtful' },
];

// OpenWeatherMap condition code ranges to our weather types
export function mapWeatherCodeToType(code: number, isNight: boolean): WeatherType {
  if (isNight && code < 800) return mapCodeToType(code);
  if (isNight) return 'night';

  return mapCodeToType(code);
}

function mapCodeToType(code: number): WeatherType {
  if (code >= 200 && code < 300) return 'stormy';   // Thunderstorm
  if (code >= 300 && code < 400) return 'rainy';     // Drizzle
  if (code >= 500 && code < 600) return 'rainy';     // Rain
  if (code >= 600 && code < 700) return 'snowy';     // Snow
  if (code >= 700 && code < 800) return 'foggy';     // Atmosphere (fog, mist)
  if (code === 800) return 'sunny';                   // Clear sky
  if (code > 800) return 'cloudy';                    // Clouds
  return 'cloudy';
}

// Default mood suggestion based on weather
export const WEATHER_DEFAULT_MOODS: Record<WeatherType, MoodType[]> = {
  sunny: ['happy', 'energetic'],
  clear: ['happy', 'relaxed'],
  cloudy: ['thoughtful', 'relaxed'],
  rainy: ['sad', 'thoughtful', 'romantic'],
  snowy: ['relaxed', 'romantic'],
  stormy: ['angry', 'energetic'],
  foggy: ['thoughtful', 'relaxed'],
  night: ['relaxed', 'romantic', 'thoughtful'],
};

// Genre weights per weather+mood combo
export const RECOMMENDATION_MAP: Record<string, string[]> = {
  'sunny_happy': ['pop', 'dance', 'funk'],
  'sunny_energetic': ['edm', 'dance', 'pop'],
  'sunny_relaxed': ['indie', 'bossa-nova', 'reggae'],
  'sunny_romantic': ['pop', 'r&b', 'soul'],
  'sunny_sad': ['indie', 'folk', 'acoustic'],
  'sunny_angry': ['punk', 'rock', 'hip-hop'],
  'sunny_thoughtful': ['indie', 'folk', 'alternative'],

  'clear_happy': ['pop', 'indie', 'funk'],
  'clear_energetic': ['edm', 'pop', 'rock'],
  'clear_relaxed': ['lofi', 'ambient', 'jazz'],
  'clear_romantic': ['jazz', 'soul', 'r&b'],
  'clear_sad': ['acoustic', 'folk', 'indie'],
  'clear_angry': ['rock', 'metal', 'punk'],
  'clear_thoughtful': ['classical', 'ambient', 'post-rock'],

  'cloudy_happy': ['indie', 'pop', 'folk'],
  'cloudy_energetic': ['rock', 'alternative', 'hip-hop'],
  'cloudy_relaxed': ['lofi', 'jazz', 'ambient'],
  'cloudy_romantic': ['indie', 'jazz', 'soul'],
  'cloudy_sad': ['indie', 'acoustic', 'folk'],
  'cloudy_angry': ['grunge', 'rock', 'metal'],
  'cloudy_thoughtful': ['post-rock', 'classical', 'ambient'],

  'rainy_happy': ['jazz', 'soul', 'bossa-nova'],
  'rainy_energetic': ['electronic', 'hip-hop', 'rock'],
  'rainy_relaxed': ['lofi', 'ambient', 'acoustic'],
  'rainy_romantic': ['jazz', 'r&b', 'soul'],
  'rainy_sad': ['acoustic', 'classical', 'folk'],
  'rainy_angry': ['grunge', 'rock', 'punk'],
  'rainy_thoughtful': ['classical', 'post-rock', 'ambient'],

  'snowy_happy': ['indie', 'pop', 'folk'],
  'snowy_energetic': ['edm', 'electronic', 'pop'],
  'snowy_relaxed': ['lofi', 'ambient', 'classical'],
  'snowy_romantic': ['classical', 'jazz', 'indie'],
  'snowy_sad': ['classical', 'ambient', 'acoustic'],
  'snowy_angry': ['metal', 'rock', 'electronic'],
  'snowy_thoughtful': ['classical', 'ambient', 'post-rock'],

  'stormy_happy': ['rock', 'punk', 'funk'],
  'stormy_energetic': ['metal', 'rock', 'edm'],
  'stormy_relaxed': ['ambient', 'lofi', 'electronic'],
  'stormy_romantic': ['rock', 'blues', 'soul'],
  'stormy_sad': ['blues', 'grunge', 'acoustic'],
  'stormy_angry': ['metal', 'punk', 'hardcore'],
  'stormy_thoughtful': ['post-rock', 'ambient', 'electronic'],

  'foggy_happy': ['indie', 'dream-pop', 'folk'],
  'foggy_energetic': ['electronic', 'alternative', 'rock'],
  'foggy_relaxed': ['ambient', 'lofi', 'dream-pop'],
  'foggy_romantic': ['dream-pop', 'indie', 'jazz'],
  'foggy_sad': ['ambient', 'folk', 'acoustic'],
  'foggy_angry': ['grunge', 'alternative', 'rock'],
  'foggy_thoughtful': ['ambient', 'post-rock', 'classical'],

  'night_happy': ['funk', 'soul', 'disco'],
  'night_energetic': ['edm', 'dance', 'electronic'],
  'night_relaxed': ['lofi', 'jazz', 'ambient'],
  'night_romantic': ['r&b', 'jazz', 'soul'],
  'night_sad': ['blues', 'jazz', 'acoustic'],
  'night_angry': ['rock', 'electronic', 'metal'],
  'night_thoughtful': ['ambient', 'classical', 'jazz'],
};
