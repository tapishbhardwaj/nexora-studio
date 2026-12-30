import { useEffect, useState } from 'react'

function formatStudioTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '00:00:00'
  }
}

export function useStudioClock(timeZone: string): string {
  const [time, setTime] = useState<string>(() => formatStudioTime(timeZone))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatStudioTime(timeZone))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [timeZone])

  return time
}
