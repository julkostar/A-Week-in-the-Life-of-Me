import type { Activity } from '../week/types'

/**
 * Week 1 (Julian): the Week-at-a-glance card — the 10-second path for recruiters.
 *
 * Should contain:
 *  - Name
 *  - Positioning: "Data science student. 100+ seminars presented. I make numbers make sense."
 *  - Looking for: "Final-year Data Science · open to 2028 graduate roles & internships in finance and tech"
 *  - A mini 7-day calendar: one `stat` per day from `activities`, each linking to `#${activity.id}`
 *  - Buttons: CV (no phone number), email, LinkedIn
 *
 * Once the layout is in, Claude animates it.
 */
export function GlanceCard({ activities }: { activities: readonly Activity[] }) {
  return (
    <header className="glance">
      <h1>Julian Raic</h1>
      <p>Week-at-a-glance card goes here ({activities.length} activities so far).</p>
    </header>
  )
}
