import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius } from '@/theme';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  unit?: string;
  color?: string;
}

export default function StatTile({ icon, label, value, unit, color = colors.neon }: Props) {
  return (
    <View style={styles.tile}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.value}>
        {value}
        {unit ? <Text style={styles.unit}> {unit}</Text> : null}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  value: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 4 },
  unit: { color: colors.muted, fontSize: font.small, fontWeight: '600' },
  label: { color: colors.muted, fontSize: font.small },
});