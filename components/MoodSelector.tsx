import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MOOD_OPTIONS, MoodType } from '../constants/weatherMoods';
import { useLanguage } from '../contexts/LanguageContext';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/theme';

interface Props {
  selectedMood: MoodType | null;
  onSelectMood: (mood: MoodType) => void;
}

export default function MoodSelector({ selectedMood, onSelectMood }: Props) {
  const { language, t } = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.howDoYouFeel}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {MOOD_OPTIONS.map((mood) => {
          const isSelected = selectedMood === mood.id;
          const label = language === 'tr' ? mood.labelTr : mood.labelEn;

          return (
            <TouchableOpacity
              key={mood.id}
              style={[styles.moodButton, isSelected && styles.moodButtonSelected]}
              onPress={() => onSelectMood(mood.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  moodButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.glassBg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.glassStroke,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    minWidth: 80,
  },
  moodButtonSelected: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  emoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  moodLabelSelected: {
    color: Colors.text,
    fontWeight: '700',
  },
});
