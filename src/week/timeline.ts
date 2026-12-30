import { DAYS, DAY_LABELS, type Activity, type Day, type Time } from './types'

export const MINUTES_PER_DAY = 24 * 60

/** Minutes since Monday 00:00. */
export function toWeekMinutes(day: Day, time: Time): number {
  const [hours, minutes] = time.split(':').map(Number)
  return DAYS.indexOf(day) * MINUTES_PER_DAY + hours * 60 + minutes
}

export function sortActivities(activities: readonly Activity[]): Activity[] {
  return [...activities].sort(
    (a, b) => toWeekMinutes(a.day, a.time) - toWeekMinutes(b.day, b.time),
  )
}

/** Minutes since midnight, always in 0–1439. */
export function minuteOfDay(weekMinutes: number): number {
  return ((weekMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY
}

/** e.g. { day: "TUE", time: "6:30am" } — rounded to 5 minutes so it ticks calmly. */
export function formatClock(weekMinutes: number): { day: string; time: string } {
  const total = Math.max(0, Math.round(weekMinutes / 5) * 5)
  const day = DAYS[Math.floor(total / MINUTES_PER_DAY) % DAYS.length]
  const mins = minuteOfDay(total)
  const h24 = Math.floor(mins / 60)
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  const mm = String(mins % 60).padStart(2, '0')
  return {
    day: DAY_LABELS[day].slice(0, 3).toUpperCase(),
    time: `${h12}:${mm}${h24 < 12 ? 'am' : 'pm'}`,
  }
}

export interface Anchor {
  /** Page y-position where this activity's section starts. */
  y: number
  /** The activity's time in week minutes. */
  t: number
}

/**
 * Fraction of each section during which the clock holds at that activity's
 * time before fast-forwarding to the next one. Keeps the sky steady while
 * someone is reading.
 */
const HOLD = 0.6

/** Turns a page y-position into a week time, using the section anchors. */
export function timeAtY(y: number, anchors: readonly Anchor[]): number {
  if (anchors.length === 0) return 0
  const first = anchors[0]
  // Above the first section (the Week-at-a-glance card): early morning before it.
  if (y <= first.y) {
    const start = Math.max(0, first.t - 120)
    const p = first.y <= 0 ? 1 : Math.max(0, y / first.y)
    return start + (first.t - start) * p
  }
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i]
    const b = anchors[i + 1]
    if (y < b.y) {
      const p = (y - a.y) / (b.y - a.y)
      const eased = Math.max(0, (p - HOLD) / (1 - HOLD))
      return a.t + (b.t - a.t) * eased
    }
  }
  return anchors[anchors.length - 1].t
}
