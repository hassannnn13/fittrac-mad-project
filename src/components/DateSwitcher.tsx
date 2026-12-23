import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';
import { addDays, prettyDate, toDateKey } from '@/utils/date';

interface Props {
  date: string;
  onChange: (date: string) => void;
}

export default function DateSwitcher({ date, onChange }: Props) {
  const isToday = date >= toDateKey();
  return (
    <View style={styles.row}>
      <Pressable onPress={() => onChange(addDays(date, -1))} hitSlop={12}>
        <Ionicons name="chevron-back" size={22} color={colors.neon} />
      </Pressable>
      <Text style={styles.text}>{prettyDate(date)}</Text>
      <Pressable
        onPress={() => !isToday && onChange(addDays(date, 1))}
        hitSlop={12}
        style={{ opacity: isToday ? 0.25 : 1 }}
      >
        <Ionicons name="chevron-forward" size={22} color={colors.neon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20 },
  text: { color: colors.text, fontSize: 17, fontWeight: '700', minWidth: 120, textAlign: 'center' },
});