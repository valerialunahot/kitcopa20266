import { useEffect, useState } from 'react'

const KEY = 'copa2026_deadline'
const DURATION = 24 * 3600 * 1000

function getDeadline() {
  try {
    const s = localStorage.getItem(KEY)
    if (s) return parseInt(s, 10)
    const d = Date.now() + DURATION
    localStorage.setItem(KEY, String(d))
    return d
  } catch (e) {
    return Date.now() + DURATION
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function useCountdown() {
  const [deadline] = useState(getDeadline)
  const [label, setLabel] = useState('23:59:59')

  useEffect(() => {
    const tick = () => {
      const d = Math.max(0, deadline - Date.now())
      const h = Math.floor(d / 3600000)
      const m = Math.floor((d % 3600000) / 60000)
      const s = Math.floor((d % 60000) / 1000)
      setLabel(`${pad(h)}:${pad(m)}:${pad(s)}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [deadline])

  return label
}
