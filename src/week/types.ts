import type { ComponentType } from 'react'

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const
export type Day = (typeof DAYS)[number]

export const DAY_LABELS: Record<Day, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
}

/** 24-hour time, e.g. "06:30" or "18:00". */
export type Time = `${number}:${number}`

/**
 * One thing that happens in the week. Add a new entry to `week.ts` to add
 * a section to the page. A day can hold several activities at different times.
 */
export interface Activity {
  /** Unique, used as the section's link anchor, e.g. "tue-van". */
  id: string
  day: Day
  /** When it happens. The clock and the sky follow this. */
  time: Time
  title: string
  /** One short stat for the Week-at-a-glance card. */
  stat: string
  /** Drawn SVG illustration (optional until it exists). */
  illustration?: ComponentType
  /** The interactive part. Every interaction must reveal something. */
  demo?: ComponentType
}
