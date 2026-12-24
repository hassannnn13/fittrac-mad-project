import { useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useCollection } from '@/hooks/useCollection';
import { MealLog, StepLog, WaterLog, WorkoutLog } from '@/types';
import { stepsToCalories, stepsToKm } from '@/utils/fitness';
import { lastNDays, toDateKey } from '@/utils/date';
import { buildDayStats, computeStreak, DayStats } from '@/utils/stats';

export interface Stats {
  loading: boolean;
  today: DayStats;
  days: DayStats[];
  byDate: Record<string, DayStats>;
  streak: number;
  totalWorkouts: number;
  distanceKmToday: number;
}

export function useStats(): Stats {
  const { profile } = useAuth();
  const workouts = useCollection<WorkoutLog>('workouts');
  const meals = useCollection<MealLog>('meals');
  const water = useCollection<WaterLog>('water');
  const steps = useCollection<StepLog>('steps');

  const weight = profile?.weightKg ?? null;
  const height = profile?.heightCm ?? null;

  return useMemo(() => {
    const keys = lastNDays(30);
    const byDate = buildDayStats(keys, {
      workouts: workouts.items,
      meals: meals.items,
      water: water.items,
      steps: steps.items,
      stepsToCalories: (n) => stepsToCalories(n, weight),
    });
    const days = keys.map((k) => byDate[k]);
    const todayKey = toDateKey();
    const today = byDate[todayKey] ?? days[days.length - 1];
    return {
      loading: workouts.loading || meals.loading || water.loading || steps.loading,
      today,
      days,
      byDate,
      streak: computeStreak(byDate, todayKey),
      totalWorkouts: workouts.items.length,
      distanceKmToday: stepsToKm(today.steps, height),
    };
  }, [workouts.items, meals.items, water.items, steps.items, workouts.loading, meals.loading, water.loading, steps.loading, weight, height]);
}