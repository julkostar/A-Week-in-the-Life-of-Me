import { motion, useMotionTemplate, useTransform, type MotionValue } from 'motion/react'
import { minuteOfDay } from '../week/timeline'

/** Sky colours through the day: [minute of day, top colour, horizon colour]. */
const STOPS: [number, string, string][] = [
  [0, '#0b1026', '#1b2140'], // midnight
  [300, '#1c2550', '#4a3b6b'], // 5:00 pre-dawn
  [390, '#6b7fd7', '#f7b267'], // 6:30 sunrise
  [480, '#7ec8f2', '#d9f0ff'], // 8:00 morning
  [720, '#4aa8e8', '#bfe6ff'], // 12:00 noon
  [1020, '#5aa0d8', '#ffe0a8'], // 17:00 late afternoon
  [1140, '#3b3f8f', '#f28c5b'], // 19:00 sunset
  [1260, '#141a3a', '#2c2a5a'], // 21:00 dusk
  [1440, '#0b1026', '#1b2140'], // back to midnight
]

const minutes = STOPS.map(([m]) => m)

export function Sky({ weekTime }: { weekTime: MotionValue<number> }) {
  const dayMinute = useTransform(weekTime, minuteOfDay)
  const top = useTransform(dayMinute, minutes, STOPS.map(([, t]) => t))
  const horizon = useTransform(dayMinute, minutes, STOPS.map(([, , h]) => h))
  const background = useMotionTemplate`linear-gradient(to bottom, ${top}, ${horizon})`

  return <motion.div className="sky" style={{ background }} aria-hidden="true" />
}
