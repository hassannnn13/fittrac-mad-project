import { MealLog, StepLog, WaterLog, WorkoutLog } from '@/types';
import { addDays } from '@/utils/date';

export interface DayStats {
  date: string;
  steps: number;
  caloriesIn: number;
  caloriesBurned: number;
  waterMl: number;
  workoutMin: number;
  workouts: number;
  meals: number;
  active: boolean;
}

interface Inputs {
  workouts: WorkoutLog[];
  meals: MealLog[];
  water: WaterLog[];
  steps: StepLog[];
  stepsToCalories: (steps: number) => number;
}

export function emptyDay(date: string): DayStats {
  return { date, steps: 0, caloriesIn: 0, caloriesBurned: 0, waterMl: 0, workoutMin: 0, workouts: 0, meals: 0, active: false };
}

export function buildDayStats(keys: string[], input: Inputs): Record<string, DayStats> {
  const out: Record<string, DayStats> = {};
  keys.forEach((k) => (out[k] = emptyDay(k)));
  let workoutKcal: Record<string, number> = {};

  input.steps.forEach((s) => {
    if (out[s.date]) out[s.date].steps = Math.max(out[s.date].steps, s.steps);
  });
  input.meals.forEach((m) => {
    if (out[m.date]) {
      out[m.date].caloriesIn += m.calories;
      out[m.date].meals += 1;
    }
  });
  input.water.forEach((w) => {
    if (out[w.date]) out[w.date].waterMl += w.amountMl;
  });
  input.workouts.forEach((w) => {
    if (out[w.date]) {
      out[w.date].workouts += 1;
      out[w.date].workoutMin += Math.round(w.durationSec / 60);
      workoutKcal[w.date] = (workoutKcal[w.date] ?? 0) + w.caloriesBurned;
    }
  });
  keys.forEach((k) => {
    const d = out[k];
    d.caloriesBurned = input.stepsToCalories(d.steps) + (workoutKcal[k] ?? 0);
    d.active = d.steps >= 1000 || d.workouts > 0 || d.meals > 0 || d.waterMl > 0;
  });
  return out;
}

export function computeStreak(byDate: Record<string, DayStats>, todayKey: string): number {
  let cursor = byDate[todayKey]?.active ? todayKey : addDays(todayKey, -1);
  let n = 0;
  while (byDate[cursor]?.active) {
    n += 1;
    cursor = addDays(cursor, -1);
  }
  return n;
}