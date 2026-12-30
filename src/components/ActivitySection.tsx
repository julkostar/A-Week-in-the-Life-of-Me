import type { Ref } from 'react'
import { motion } from 'motion/react'
import { DAY_LABELS, type Activity } from '../week/types'

/** Renders one activity from week.ts. The layout is shared; content comes from the data. */
export function ActivitySection({
  activity,
  ref,
}: {
  activity: Activity
  ref: Ref<HTMLElement>
}) {
  const { id, day, time, title, illustration: Illustration, demo: Demo } = activity

  return (
    <section id={id} ref={ref} className="activity" aria-labelledby={`${id}-title`}>
      <motion.div
        className="activity-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="activity-when">
          {DAY_LABELS[day]} · {time}
        </p>
        <h2 id={`${id}-title`}>{title}</h2>
        {Illustration && (
          <div className="activity-illustration">
            <Illustration />
          </div>
        )}
        {Demo && (
          <div className="activity-demo">
            <Demo />
          </div>
        )}
      </motion.div>
    </section>
  )
}
