import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Song } from '../data/songs';
import SongCard from './SongCard';
import { useLanguage } from '../contexts/LanguageContext';
import { Colors, Spacing, FontSize } from '../constants/theme';

interface Props {
  songs: Song[];
  onSongPress?: () => void;
}

export default function SongList({ songs, onSongPress }: Props) {
  const { t } = useLanguage();

  if (songs.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{t.noRecommendations}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.recommendations}</Text>
      {songs.map((song) => (
        <SongCard key={song.id} song={song} playlist={songs} onPress={onSongPress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.lg,
    paddingBottom: 120, // space for mini player
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  emptyContainer: {
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
