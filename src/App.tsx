import { useRef } from 'react'
import { MotionConfig } from 'motion/react'
import { ActivitySection } from './components/ActivitySection'
import { Clock } from './components/Clock'
import { GlanceCard } from './components/GlanceCard'
import { Sky } from './components/Sky'
import { sortActivities } from './week/timeline'
import { useWeekTime } from './week/useWeekTime'
import { WEEK } from './week/week'

const activities = sortActivities(WEEK)

export default function App() {
  const sections = useRef(new Map<string, HTMLElement>())
  const weekTime = useWeekTime(activities, sections)

  return (
    // reducedMotion="user": respects the visitor's "reduce motion" setting everywhere.
    <MotionConfig reducedMotion="user">
      <Sky weekTime={weekTime} />
      <Clock weekTime={weekTime} activities={activities} />
      <main>
        <GlanceCard activities={activities} />
        {activities.map((activity) => (
          <ActivitySection
            key={activity.id}
            activity={activity}
            ref={(el) => {
              if (el) sections.current.set(activity.id, el)
              else sections.current.delete(activity.id)
            }}
          />
        ))}
      </main>
    </MotionConfig>
  )
}
