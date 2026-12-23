import React from 'react';
import { ScrollView, StyleSheet, Text, View, ViewStyle, RefreshControlProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, font, spacing } from '@/theme';

interface Props {
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;
  scroll?: boolean;
  /** Set to false on screens that already have a navigation header. */
  safeTop?: boolean;
  contentStyle?: ViewStyle;
  refreshControl?: React.ReactElement<RefreshControlProps>;
  children: React.ReactNode;
}

export default function Screen({
  title,
  subtitle,
  right,
  scroll = true,
  safeTop = true,
  contentStyle,
  refreshControl,
  children,
}: Props) {
  const header = title ? (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  ) : null;

  return (
    <SafeAreaView style={styles.safe} edges={safeTop ? ['top'] : []}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.content, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={refreshControl}
        >
          {header}
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, { flex: 1 }, contentStyle]}>
          {header}
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl * 2, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  title: { color: colors.text, fontSize: font.h1, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: font.body, marginTop: 2 },
});