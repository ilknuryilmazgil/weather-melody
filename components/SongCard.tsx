import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Song } from '../data/songs';
import { usePlayer } from '../contexts/PlayerContext';
import { Colors, BorderRadius, Spacing, FontSize } from '../constants/theme';

interface Props {
  song: Song;
  playlist: Song[];
  onPress?: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function SongCard({ song, playlist, onPress }: Props) {
  const { currentSong, isPlaying, playSong } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handlePress = async () => {
    await playSong(song, playlist);
    onPress?.();
  };

  return (
    <TouchableOpacity
      style={[styles.container, isCurrentSong && styles.containerActive]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image source={{ uri: song.coverUrl }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.artist}
        </Text>
        <Text style={styles.meta}>
          {song.genre} • {formatDuration(song.duration)}
        </Text>
      </View>
      <TouchableOpacity style={styles.playButton} onPress={handlePress}>
        <Ionicons
          name={isCurrentSong && isPlaying ? 'pause-circle' : 'play-circle'}
          size={40}
          color={isCurrentSong ? Colors.primary : Colors.text}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.glassBg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.glassStroke,
    padding: Spacing.sm,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  containerActive: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary + '40',
  },
  cover: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
  },
  info: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  artist: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  meta: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  playButton: {
    padding: Spacing.xs,
  },
});
