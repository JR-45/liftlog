import { EXERCISE_CATALOG } from './exerciseCatalog'
import type { DurationUnit, TrackingType } from './sets'
import type { PlanExerciseDraft } from './trainingPlan'

/** Pace wird aus den gespeicherten Werten berechnet, nicht separat gespeichert. */
export function formatPace(seconds: number, distance: number): string | null {
  if (!Number.isFinite(seconds) || !Number.isFinite(distance) || seconds <= 0 || distance <= 0) return null
  const pace = Math.round(seconds / distance)
  return `${Math.floor(pace / 60)}:${String(pace % 60).padStart(2, '0')} min/km`
}

export function formatSpeed(seconds: number, distance: number): string | null {
  if (!Number.isFinite(seconds) || !Number.isFinite(distance) || seconds <= 0 || distance <= 0) return null
  return `${Number((distance * 3600 / seconds).toFixed(1)).toLocaleString('de-DE')} km/h`
}

export function durationUnitForTarget(seconds: number | null): DurationUnit {
  return seconds === null || seconds >= 120 ? 'minutes' : 'seconds'
}

/** Einheit für Dauer-Eingaben im Plan-Editor: ab 2 Minuten in h/min, darunter in Sekunden. */
export function planDurationUnit(minSeconds: number | null, maxSeconds: number | null): DurationUnit {
  return durationUnitForTarget(minSeconds ?? maxSeconds)
}

/** Passt bestehende Sekunden-Vorgaben beim Wechsel auf Minuten auf volle Minuten (ab 1 Min.) an. */
export function normalizeDurationForUnit(
  minSeconds: number | null,
  maxSeconds: number | null,
  unit: DurationUnit,
): { duration_min: number | null; duration_max: number | null } {
  if (unit === 'seconds') return { duration_min: minSeconds, duration_max: maxSeconds }
  const snap = (value: number | null) => (value === null ? null : Math.min(86_400, Math.max(60, Math.round(value / 60) * 60)))
  const min = snap(minSeconds)
  const max = snap(maxSeconds)
  return { duration_min: min, duration_max: min !== null && max !== null ? Math.max(min, max) : max }
}

export function isCardioExercise(name: string): boolean {
  return EXERCISE_CATALOG.some(item => item.name === name && item.group === 'Cardio & Ausdauer')
}

export function supportsGps(name: string): boolean {
  return EXERCISE_CATALOG.some(item => item.name === name && item.gps === true)
}

export function exerciseDefaults(name: string, tracking_type: TrackingType): Partial<PlanExerciseDraft> {
  const cardio = isCardioExercise(name)
  return {
    tracking_type, alternative_exercise_id: null,
    sets_min: cardio ? 1 : 3, sets_max: cardio ? 1 : 3,
    reps_min: tracking_type === 'duration' ? null : 8,
    reps_max: tracking_type === 'duration' ? null : 12,
    duration_min: tracking_type === 'duration' && !cardio ? 30 : null,
    duration_max: tracking_type === 'duration' && !cardio ? 60 : null,
  }
}
