import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import WeatherCard from '../components/WeatherCard';
import MoodSelector from '../components/MoodSelector';
import SongList from '../components/SongList';
import MiniPlayer from '../components/MiniPlayer';
import LanguageToggle from '../components/LanguageToggle';
import { WeatherData, getWeather } from '../services/weatherService';
import { getRecommendations } from '../services/recommendationEngine';
import { MoodType, WeatherType } from '../constants/weatherMoods';
import { Song } from '../data/songs';
import { useLanguage } from '../contexts/LanguageContext';
import { Colors, WeatherGradients, Spacing, FontSize } from '../constants/theme';

export default function HomeScreen() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [recommendations, setRecommendations] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  const loadWeather = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        // Use mock weather when permission denied
        const mockWeather = await getWeather(0, 0);
        setWeather(mockWeather);
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const weatherData = await getWeather(
        location.coords.latitude,
        location.coords.longitude
      );
      setWeather(weatherData);
    } catch (err) {
      setError(t.weatherError);
      // Still use mock data on error
      const mockWeather = await getWeather(0, 0);
      setWeather(mockWeather);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadWeather();
  }, []);

  useEffect(() => {
    if (weather) {
      const songs = getRecommendations(weather.weatherType, selectedMood);
      setRecommendations(songs);
    }
  }, [weather, selectedMood]);

  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood((prev) => (prev === mood ? null : mood));
  };

  const gradientColors = weather
    ? (WeatherGradients[weather.weatherType] || WeatherGradients.default)
    : WeatherGradients.default;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors as [string, string, ...string[]]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appName}>{t.appName}</Text>
          <LanguageToggle />
        </View>

        {/* Weather */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.text} />
            <Text style={styles.loadingText}>{t.loading}</Text>
          </View>
        ) : weather ? (
          <WeatherCard weather={weather} />
        ) : null}

        {error && (
          <TouchableOpacity style={styles.errorContainer} onPress={loadWeather}>
            <Text style={styles.errorText}>{error}</Text>
            <Text style={styles.retryText}>{t.retry}</Text>
          </TouchableOpacity>
        )}

        {/* Mood Selector */}
        <MoodSelector selectedMood={selectedMood} onSelectMood={handleMoodSelect} />

        {/* Song Recommendations */}
        <SongList songs={recommendations} />
      </ScrollView>

      <MiniPlayer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  appName: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
  },
  loadingContainer: {
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.text,
    marginTop: Spacing.md,
    fontSize: FontSize.md,
  },
  errorContainer: {
    margin: Spacing.md,
    padding: Spacing.md,
    backgroundColor: 'rgba(233, 69, 96, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
  },
  errorText: {
    color: Colors.accent,
    fontSize: FontSize.md,
  },
  retryText: {
    color: Colors.text,
    fontSize: FontSize.sm,
    marginTop: 4,
    textDecorationLine: 'underline',
  },
});
