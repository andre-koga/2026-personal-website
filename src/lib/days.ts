import { BIRTH_DATE, STORAGE_KEY } from '../config'

function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Start of today in local timezone. */
export function todayLocal(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function daysAlive(now = todayLocal()): number {
  const birth = parseLocalDate(BIRTH_DATE)
  const ms = now.getTime() - birth.getTime()
  return Math.max(0, Math.floor(ms / 86_400_000))
}

/** One marble per calendar month since birth (monthiversary). */
export function monthsAlive(now = todayLocal()): number {
  const birth = parseLocalDate(BIRTH_DATE)
  let months =
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth())
  if (now.getDate() < birth.getDate()) months--
  return Math.max(0, months)
}

export function todayIso(): string {
  const t = todayLocal()
  const y = t.getFullYear()
  const m = String(t.getMonth() + 1).padStart(2, '0')
  const d = String(t.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function nextMidnightMs(): number {
  const now = new Date()
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return midnight.getTime() - now.getTime()
}

export function getLastMarbleMonth(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw === null ? null : Number(raw)
  } catch {
    return null
  }
}

export function setLastMarbleMonth(month: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(month))
  } catch {
    // private browsing
  }
}

/** True when a new month has started since the last stored month. */
export function isNewMonthSinceLastVisit(): boolean {
  const last = getLastMarbleMonth()
  if (last === null) return false
  return monthsAlive() > last
}
