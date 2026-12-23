export function stepsToKm(steps: number, heightCm: number | null): number {
  const h = heightCm && heightCm > 0 ? heightCm : 170;
  const strideM = (h * 0.415) / 100;
  return (steps * strideM) / 1000;
}

export function stepsToCalories(steps: number, weightKg: number | null): number {
  const w = weightKg && weightKg > 0 ? weightKg : 70;
  return Math.round(steps * 0.04 * (w / 70));
}

export function workoutCalories(durationSec: number, met: number, weightKg: number | null): number {
  const w = weightKg && weightKg > 0 ? weightKg : 70;
  return Math.round(met * w * (durationSec / 3600));
}

export function bmi(heightCm: number | null, weightKg: number | null): number | null {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) return null;
  const m = heightCm / 100;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

export function bmiLabel(value: number | null): string {
  if (value === null) return '-';
  if (value < 18.5) return 'Underweight';
  if (value < 25) return 'Healthy';
  if (value < 30) return 'Overweight';
  return 'Obese';
}

export function clamp01(n: number): number {
  if (!isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

export function pct(value: number, goal: number): number {
  return goal > 0 ? Math.round(clamp01(value / goal) * 100) : 0;
}

export function fmt(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}