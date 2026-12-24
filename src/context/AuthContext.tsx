import { useEffect, useState } from 'react';
import { DEFAULT_GOALS, DEFAULT_REMINDERS, UserProfile } from '@/types';

export interface SessionUser {
  uid: string;
  email: string;
  name: string;
}

const user: SessionUser = { uid: 'local', email: 'me@local', name: 'You' };

let profile: UserProfile = {
  uid: 'local',
  name: 'You',
  email: 'me@local',
  age: null,
  heightCm: null,
  weightKg: null,
  goals: { ...DEFAULT_GOALS },
  reminders: { ...DEFAULT_REMINDERS },
  createdAt: 0,
};

const listeners = new Set<() => void>();

export function useAuth() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const listener = () => setTick((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    user,
    profile,
    loading: false,
    cloud: false,
    updateProfile: async (patch: Partial<UserProfile>) => {
      profile = { ...profile, ...patch };
      listeners.forEach((l) => l());
    },
    signOut: async () => {},
  };
}