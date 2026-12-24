import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Screen from '@/components/Screen';
import Card from '@/components/Card';
import ProgressRing from '@/components/ProgressRing';
import StatTile from '@/components/StatTile';
import SectionHeader from '@/components/SectionHeader';
import { useAuth } from '@/context/AuthContext';
import { useStats } from '@/hooks/useStats';
import { useCollection } from '@/hooks/useCollection';
import { StepLog } from '@/types';
import { colors, font, radius } from '@/theme';
import { shortDay, toDateKey, weekDays } from '@/utils/date';
import { fmt, pct } from '@/utils/fitness';

function greeting(): string {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function DashboardScreen() {
  const router = useRouter();
  const { profile } = useAuth();
  const stats = useStats();
  const steps = useCollection<StepLog>('steps');
  if (!profile) return null;

  const g = profile.goals;
  const t = stats.today;
  const todayKey = toDateKey();

  const addSteps = async (n: number) => {
    await steps.upsert({ id: todayKey, date: todayKey, steps: t.steps + n, createdAt: Date.now() });
  };

  return (
    <Screen
      title={`${greeting()}, ${profile.name.split(' ')[0]}`}
      subtitle="Here is your day at a glance"
      right={
        <Pressable style={styles.streak} onPress={() => router.push('/achievements')}>
          <Ionicons name="flame" size={18} color={colors.orange} />
          <Text style={styles.streakText}>{stats.streak}</Text>
        </Pressable>
      }
    >
      <Card style={styles.hero}>
        <ProgressRing progress={t.steps / g.steps} size={190} stroke={16}>
          <Ionicons name="walk" size={26} color={colors.neon} />
          <Text style={styles.bigNum}>{fmt(t.steps)}</Text>
          <Text style={styles.muted}>of {fmt(g.steps)} steps</Text>
        </ProgressRing>
        <Text style={styles.heroNote}>
          {pct(t.steps, g.steps) >= 100 ? 'Step goal reached. Great job!' : `${pct(t.steps, g.steps)}% of your daily step goal`}
        </Text>
        <View style={styles.manual}>
          <Text style={styles.mutedSmall}>No pedometer? Add steps manually:</Text>
          <Pressable style={styles.pill} onPress={() => addSteps(500)}><Text style={styles.pillText}>+500</Text></Pressable>
          <Pressable style={styles.pill} onPress={() => addSteps(1000)}><Text style={styles.pillText}>+1000</Text></Pressable>
        </View>
      </Card>

      <View style={styles.row}>
        <StatTile icon="flame-outline" label="Burned" value={fmt(t.caloriesBurned)} unit="kcal" color={colors.orange} />
        <StatTile icon="navigate-outline" label="Distance" value={stats.distanceKmToday.toFixed(2)} unit="km" />
        <StatTile icon="time-outline" label="Active" value={String(t.workoutMin)} unit="min" color={colors.water} />
      </View>

      <View style={styles.row}>
        <Card style={styles.mini} onPress={() => router.push('/nutrition')}>
          <ProgressRing progress={t.caloriesIn / g.calories} size={84} stroke={9} color={colors.orange}>
            <Ionicons name="restaurant" size={22} color={colors.orange} />
          </ProgressRing>
          <Text style={styles.miniVal}>{fmt(t.caloriesIn)}</Text>
          <Text style={styles.mutedSmall}>of {fmt(g.calories)} kcal eaten</Text>
        </Card>
        <Card style={styles.mini} onPress={() => router.push('/water')}>
          <ProgressRing progress={t.waterMl / g.waterMl} size={84} stroke={9} color={colors.water}>
            <Ionicons name="water" size={22} color={colors.water} />
          </ProgressRing>
          <Text style={styles.miniVal}>{fmt(t.waterMl)}</Text>
          <Text style={styles.mutedSmall}>of {fmt(g.waterMl)} ml water</Text>
        </Card>
      </View>

      <SectionHeader title="Quick actions" />
      <View style={styles.row}>
        <Action icon="play" label="Workout" onPress={() => router.push('/workout')} />
        <Action icon="restaurant" label="Log meal" onPress={() => router.push('/nutrition')} />
        <Action icon="water" label="Water" onPress={() => router.push('/water')} />
        <Action icon="trophy" label="Badges" onPress={() => router.push('/achievements')} />
      </View>

      <SectionHeader title="This week" />
      <Card style={styles.week}>
        {weekDays().map((d) => {
          const day = stats.byDate[d];
          const on = day?.active;
          return (
            <View key={d} style={{ alignItems: 'center', gap: 6 }}>
              <View style={[styles.dot, on && { backgroundColor: colors.neon }, d === todayKey && { borderColor: colors.neon }]}>
                {on ? <Ionicons name="checkmark" size={16} color="#000" /> : null}
              </View>
              <Text style={styles.mutedSmall}>{shortDay(d)}</Text>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

function Action({ icon, label, onPress }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.action} onPress={onPress}>
      <Ionicons name={icon} size={22} color={colors.neon} />
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: 12 },
  bigNum: { color: colors.text, fontSize: font.huge - 8, fontWeight: '900' },
  muted: { color: colors.muted, fontSize: 13 },
  mutedSmall: { color: colors.muted, fontSize: 12 },
  heroNote: { color: colors.text, fontWeight: '700' },
  manual: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  pill: { backgroundColor: colors.neonSoft, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
  pillText: { color: colors.neon, fontWeight: '800' },
  row: { flexDirection: 'row', gap: 10 },
  mini: { flex: 1, alignItems: 'center', gap: 6 },
  miniVal: { color: colors.text, fontSize: 20, fontWeight: '800' },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 8 },
  streakText: { color: colors.text, fontWeight: '800' },
  action: { flex: 1, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center', paddingVertical: 14, gap: 6 },
  actionText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  dot: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.cardAlt, borderWidth: 2, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
});