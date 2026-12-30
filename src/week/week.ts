import type { Activity } from './types'

/**
 * Julian's week. Add an activity by adding an entry here; the page sorts
 * them by day and time, and the clock and sky follow automatically.
 *
 * Week 1 (Julian): build the Mon and Tue `demo` components in src/activities/
 * and plug them in below.
 */
export const WEEK: Activity[] = [
  {
    id: 'mon-uni',
    day: 'mon',
    time: '09:00',
    title: 'Data Science at the University of Melbourne',
    stat: 'WAM 83 · High Distinction',
  },
  {
    id: 'tue-van',
    day: 'tue',
    time: '06:30',
    title: 'Parade College Breakfast Van',
    stat: 'Up to 30 fed every Tuesday',
  },
]
