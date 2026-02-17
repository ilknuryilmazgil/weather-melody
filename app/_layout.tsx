import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LanguageProvider } from '../contexts/LanguageContext';
import { PlayerProvider } from '../contexts/PlayerContext';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <PlayerProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
            animation: 'slide_from_right',
          }}
        />
      </PlayerProvider>
    </LanguageProvider>
  );
}
