import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'motion/react'
import { formatClock } from '../week/timeline'
import { DAYS, DAY_LABELS, type Activity } from '../week/types'

/**
 * Fixed clock in the corner showing the week time as you scroll.
 * Clicking it reveals the days that have something on, to jump straight there.
 */
export function Clock({
  weekTime,
  activities,
}: {
  weekTime: MotionValue<number>
  activities: readonly Activity[]
}) {
  const [label, setLabel] = useState(() => formatClock(weekTime.get()))
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useMotionValueEvent(weekTime, 'change', (minutes) => {
    const next = formatClock(minutes)
    setLabel((prev) => (prev.day === next.day && prev.time === next.time ? prev : next))
  })

  const days = DAYS.filter((day) => activities.some((a) => a.day === day))

  const jumpTo = (day: (typeof DAYS)[number]) => {
    const first = activities.find((a) => a.day === day)
    if (!first) return
    document.getElementById(first.id)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    setOpen(false)
  }

  return (
    <nav className="clock" aria-label="Jump to a day">
      <button
        type="button"
        className="clock-face"
        aria-expanded={open}
        aria-controls="clock-days"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="clock-day">{label.day}</span>
        <span className="clock-sep" aria-hidden="true">·</span>
        <span className="clock-time">{label.time}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="clock-days"
            className="clock-days"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {days.map((day) => (
              <li key={day}>
                <button type="button" onClick={() => jumpTo(day)}>
                  {DAY_LABELS[day]}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  )
}
