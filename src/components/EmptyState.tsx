import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';

export default function EmptyState({
  icon = 'leaf-outline',
  text,
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  text: string;
}) {
  return (
    <View style={styles.box}>
      <Ionicons name={icon} size={28} color={colors.muted} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 8, paddingVertical: 24 },
  text: { color: colors.muted, fontSize: 14, textAlign: 'center' },
});