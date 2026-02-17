import { songs, Song } from '../data/songs';
import { WeatherType, MoodType, RECOMMENDATION_MAP } from '../constants/weatherMoods';

export function getRecommendations(
  weather: WeatherType,
  mood: MoodType | null,
  limit: number = 15
): Song[] {
  if (!mood) {
    // No mood selected: return songs matching the current weather
    const weatherSongs = songs.filter((s) => s.weather.includes(weather));
    return shuffleArray(weatherSongs).slice(0, limit);
  }

  const key = `${weather}_${mood}`;
  const preferredGenres = RECOMMENDATION_MAP[key] || [];

  // Score each song
  const scored = songs.map((song) => {
    let score = 0;

    // Genre match (highest priority)
    const genreIndex = preferredGenres.indexOf(song.genre);
    if (genreIndex !== -1) {
      score += (preferredGenres.length - genreIndex) * 10;
    }

    // Mood match
    if (song.mood.includes(mood)) {
      score += 15;
    }

    // Weather match
    if (song.weather.includes(weather)) {
      score += 8;
    }

    // Small random factor for variety
    score += Math.random() * 5;

    return { song, score };
  });

  // Sort by score descending, take top results
  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.song);
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
