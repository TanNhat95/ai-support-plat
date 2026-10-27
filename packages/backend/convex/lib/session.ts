import { SESSION_DURATION_MS } from "../constants"

/** Refresh contact session when less than 4 hours remain. */
export const AUTO_REFRESH_THRESHOLD_MS = 4 * 60 * 60 * 1000

export function computeSessionExpiresAt(nowMs: number = Date.now()): number {
  return nowMs + SESSION_DURATION_MS
}

export function isSessionExpired(
  expiresAt: number,
  nowMs: number = Date.now()
): boolean {
  return expiresAt < nowMs
}

export function isSessionValid(
  session: { expiresAt: number } | null | undefined,
  nowMs: number = Date.now()
): boolean {
  if (!session) return false
  return !isSessionExpired(session.expiresAt, nowMs)
}

/** Whether the contact session should be extended on activity. */
export function shouldRefreshSession(
  expiresAt: number,
  nowMs: number = Date.now()
): boolean {
  if (isSessionExpired(expiresAt, nowMs)) return false
  const timeRemaining = expiresAt - nowMs
  return timeRemaining < AUTO_REFRESH_THRESHOLD_MS
}

export { SESSION_DURATION_MS }
