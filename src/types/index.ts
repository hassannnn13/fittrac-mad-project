export type CollectionName = 'workouts' | 'meals' | 'water' | 'steps' | 'achievements';

export interface Goals {
  steps: number;
  calories: number;
  waterMl: number;
  workoutMinutes: number;
}

export interface Reminders {
  water: boolean;
  workout: boolean;
  workoutTime: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  goals: Goals;
  reminders: Reminders;
  createdAt: number;
}

export interface BaseDoc {
  id: string;
  date: string;
  createdAt: number;
}

export interface LoggedSet {
  reps: number;
  weight: number;
  done: boolean;
}
export interface LoggedExercise {
  exerciseId: string;
  name: string;
  sets: LoggedSet[];
}
export interface WorkoutLog extends BaseDoc {
  title: string;
  exercises: LoggedExercise[];
  durationSec: number;
  caloriesBurned: number;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export interface MealLog extends BaseDoc {
  name: string;
  calories: number;
  meal: MealType;
}

export interface WaterLog extends BaseDoc {
  amountMl: number;
}

/** One document per day, id === date. */
export interface StepLog extends BaseDoc {
  steps: number;
}

/** A badge the user has unlocked. id === badge id. */
export interface AchievementDoc extends BaseDoc {}

export const DEFAULT_GOALS: Goals = {
  steps: 8000,
  calories: 2200,
  waterMl: 2500,
  workoutMinutes: 30,
};

export const DEFAULT_REMINDERS: Reminders = {
  water: false,
  workout: false,
  workoutTime: '18:00',
};