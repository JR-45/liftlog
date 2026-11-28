import { useEffect, useState } from 'react'
import { formatRange } from '../../domain/sets'
import { circuitSteps, circuitTarget, formatStepTarget } from '../../domain/circuit'
import { durationUnitForTarget, isCardioExercise } from '../../domain/cardio'
import { findExerciseGuide } from '../../domain/exerciseGuides'
import { ChevronRightIcon, PlayIcon } from '../../lib/icons'
import { loadDay, type PlanEntry } from './api'
import { ExerciseGuideView } from './ExerciseGuideView'

function target(entry: PlanEntry): string {
  if (entry.exercise.tracking_type === 'duration' && isCardioExercise(entry.exercise.name)) {
    const minutes = formatRange(entry.duration_min === null ? null : entry.duration_min / 60, entry.duration_max === null ? null : entry.duration_max / 60)
    return minutes ? `${minutes} Min.` : 'Minuten frei'
  }
  const sets = formatRange(entry.sets_min, entry.sets_max)
  if (entry.steps?.length) return circuitTarget(sets, entry.steps.length)
  const reps = formatRange(entry.reps_min, entry.reps_max)
  if (reps) return `${sets}${entry.sets_min !== entry.sets_max ? ' Runden' : ''} × ${reps}`
  const unit = durationUnitForTarget(entry.duration_min)
  const divisor = unit === 'minutes' ? 60 : 1
  const duration = formatRange(entry.duration_min === null ? null : entry.duration_min / divisor, entry.duration_max === null ? null : entry.duration_max / divisor)
  return duration ? `${sets} × ${duration} ${unit === 'minutes' ? 'Min.' : 'Sek.'}` : 'Dauer frei'
}

/** Zeigt einen anderen Trainingstag nur an. Hier wird nichts gespeichert. */
export function DayPreview({ planDayId, today, dayName, dayLabel, resume, onTakeOver }: {
  planDayId: string; today: string; dayName: string; dayLabel: string
  /** Ob ein heute schon begonnener Tag direkt geöffnet wird. Aus, wenn bewusst zur Vorschau gewechselt wurde. */
  resume: boolean; onTakeOver: (planDayId: string) => void
}) {
  const [entries, setEntries] = useState<PlanEntry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [openGuideId, setOpenGuideId] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadDay(planDayId, today).then((data) => {
      if (cancelled) return
      // Mit heute gespeicherten Sätzen geht es direkt weiter. Ein nur gestartetes Training zählt nicht.
      if (resume && data.todaySets.length > 0) onTakeOver(planDayId)
      else setEntries(data.entries)
    }).catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [planDayId, today, resume, onTakeOver])

  if (failed) return <p role="alert" className="mt-6 text-sm text-danger">Der Tag konnte nicht geladen werden.</p>
  if (!entries) return <p className="mt-6 text-sm text-muted">Wird geladen …</p>

  return <section className="mt-4" aria-label={`Vorschau ${dayLabel}`}>
    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{dayLabel} · Vorschau</p>
    <h2 className="mt-1 text-2xl text-foreground">{dayName}</h2>
    <ul className="mt-3 divide-y divide-line/[0.06] rounded-2xl border border-line/[0.08] bg-surface px-4">
      {entries.map((entry) => {
        const steps = circuitSteps(entry.steps, entry.step_reps, entry.step_weights, entry.reps_max)
        // Bei Zirkeln zählt der eigene Ablauf, nicht die allgemeine Ausführung.
        const guide = steps.length > 0 ? null : findExerciseGuide(entry.exercise.name)
        const isGuideOpen = openGuideId === entry.id
        return (
          <li key={entry.id} className="py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block font-medium text-foreground">{entry.exercise.name}</span>
                <span className="block text-sm tabular-nums text-muted">{target(entry)}</span>
              </div>
              {guide && (
                <button
                  type="button"
                  aria-expanded={isGuideOpen}
                  onClick={() => setOpenGuideId(isGuideOpen ? null : entry.id)}
                  className="flex min-h-11 shrink-0 items-center gap-1 text-xs font-medium text-accent-ink"
                >
                  <PlayIcon className="h-3.5 w-3.5" />
                  <span>Ausführung</span>
                  <ChevronRightIcon className={`h-4 w-4 transition-transform ${isGuideOpen ? 'rotate-90' : ''}`} />
                </button>
              )}
            </div>
            {steps.length > 0 && (
              <ul className="mt-1.5 divide-y divide-line/[0.06]" aria-label="Bewegungen pro Runde">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
                    <span className="min-w-0 text-foreground">{step.name}</span>
                    <span className="shrink-0 tabular-nums text-muted">{formatStepTarget(step)}</span>
                  </li>
                ))}
              </ul>
            )}
            {guide && isGuideOpen && (
              <div className="mt-2.5">
                <ExerciseGuideView guide={guide} />
              </div>
            )}
          </li>
        )
      })}
    </ul>
    <p className="mt-4 text-sm text-muted">Trainieren und abhaken geht nur für heute.</p>
    <button type="button" className="mt-2 min-h-11 text-sm font-medium text-neon" onClick={() => onTakeOver(planDayId)}>Stattdessen heute trainieren</button>
  </section>
}
