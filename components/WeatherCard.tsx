import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { WeatherData } from '../services/weatherService';
import { useLanguage } from '../contexts/LanguageContext';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/theme';
import { WeatherType } from '../constants/weatherMoods';

interface Props {
  weather: WeatherData;
}

const weatherIcons: Record<WeatherType, keyof typeof Ionicons.glyphMap> = {
  sunny: 'sunny',
  clear: 'sunny-outline',
  cloudy: 'cloud',
  rainy: 'rainy',
  snowy: 'snow',
  stormy: 'thunderstorm',
  foggy: 'cloud-outline',
  night: 'moon',
};

export default function WeatherCard({ weather }: Props) {
  const { t } = useLanguage();
  const weatherKey = weather.weatherType as keyof typeof t.weatherConditions;

  return (
    <View style={styles.container}>
      <View style={styles.glassCard}>
        <View style={styles.mainRow}>
          <Ionicons
            name={weatherIcons[weather.weatherType] || 'cloud'}
            size={64}
            color={Colors.text}
          />
          <View style={styles.tempContainer}>
            <Text style={styles.temp}>{weather.temp}°</Text>
            <Text style={styles.city}>{weather.city}</Text>
            <Text style={styles.condition}>
              {t.weatherConditions[weatherKey] || weather.description}
            </Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="thermometer-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.detailText}>
              {t.feelsLike} {weather.feelsLike}°
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="water-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.detailText}>
              {t.humidity} {weather.humidity}%
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="speedometer-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.detailText}>
              {t.wind} {weather.windSpeed} km/h
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  glassCard: {
    backgroundColor: Colors.glassBg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.glassStroke,
    padding: Spacing.lg,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  tempContainer: {
    flex: 1,
  },
  temp: {
    fontSize: FontSize.title + 12,
    fontWeight: '700',
    color: Colors.text,
  },
  city: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.text,
    marginTop: -4,
  },
  condition: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
    marginTop: 2,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.glassStroke,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});
