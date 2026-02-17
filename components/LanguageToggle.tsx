import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/theme';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <TouchableOpacity style={styles.button} onPress={toggleLanguage} activeOpacity={0.7}>
      <Text style={styles.text}>{language === 'tr' ? 'EN' : 'TR'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.glassBg,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.glassStroke,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
  },
  text: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.text,
  },
});
