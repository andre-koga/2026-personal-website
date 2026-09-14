import { useCallback, useEffect, useState } from 'react'
import {
  getLastMarbleMonth,
  isNewMonthSinceLastVisit,
  monthsAlive,
  nextMidnightMs,
  setLastMarbleMonth,
} from '../lib/days'

export function useMarbleMonth() {
  const [count, setCount] = useState(() => monthsAlive())
  const [droppingIndex, setDroppingIndex] = useState<number | null>(() =>
    isNewMonthSinceLastVisit() && monthsAlive() > 0 ? monthsAlive() - 1 : null,
  )

  const onDropComplete = useCallback(() => {
    setDroppingIndex(null)
    setLastMarbleMonth(monthsAlive())
  }, [])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const schedule = () => {
      timer = setTimeout(() => {
        const next = monthsAlive()
        if (next > count) {
          setCount(next)
          setDroppingIndex(next - 1)
        }
        schedule()
      }, nextMidnightMs())
    }

    schedule()
    return () => clearTimeout(timer)
  }, [count])

  useEffect(() => {
    if (getLastMarbleMonth() === null && droppingIndex === null && count > 0) {
      setLastMarbleMonth(monthsAlive())
    }
  }, [count, droppingIndex])

  return { count, droppingIndex, onDropComplete }
}
