import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import { useMotionValue, useMotionValueEvent, useScroll, type MotionValue } from 'motion/react'
import { timeAtY, toWeekMinutes, type Anchor } from './timeline'
import type { Activity } from './types'

/**
 * The page's "current time in the week", driven by scroll position.
 * Reads where each activity's section sits on the page and maps the
 * middle of the viewport onto those times.
 */
export function useWeekTime(
  activities: readonly Activity[],
  sections: RefObject<Map<string, HTMLElement>>,
): MotionValue<number> {
  const { scrollY } = useScroll()
  const anchors = useRef<Anchor[]>([])
  const weekTime = useMotionValue(0)

  const update = useCallback(() => {
    weekTime.set(timeAtY(scrollY.get() + window.innerHeight / 2, anchors.current))
  }, [scrollY, weekTime])

  useMotionValueEvent(scrollY, 'change', update)

  useLayoutEffect(() => {
    const measure = () => {
      anchors.current = activities.flatMap((activity) => {
        const el = sections.current.get(activity.id)
        if (!el) return []
        return [
          {
            y: el.getBoundingClientRect().top + window.scrollY,
            t: toWeekMinutes(activity.day, activity.time),
          },
        ]
      })
      update()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [activities, sections, update])

  return weekTime
}
