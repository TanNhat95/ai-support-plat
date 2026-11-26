import { describe, expect, it } from "vitest"

import {
  AUTO_REFRESH_THRESHOLD_MS,
  computeSessionExpiresAt,
  isSessionExpired,
  isSessionValid,
  SESSION_DURATION_MS,
  shouldRefreshSession,
} from "../convex/lib/session"

describe("contact session TTL", () => {
  const now = Date.UTC(2026, 10, 15, 12, 0, 0)

  it("uses a 24h session duration", () => {
    expect(SESSION_DURATION_MS).toBe(24 * 60 * 60 * 1000)
    expect(computeSessionExpiresAt(now) - now).toBe(SESSION_DURATION_MS)
  })

  it("marks sessions past expiresAt as expired", () => {
    expect(isSessionExpired(now - 1, now)).toBe(true)
    expect(isSessionExpired(now + 1, now)).toBe(false)
    expect(isSessionValid(null, now)).toBe(false)
    expect(isSessionValid({ expiresAt: now + 1000 }, now)).toBe(true)
    expect(isSessionValid({ expiresAt: now - 1000 }, now)).toBe(false)
  })

  it("refreshes when under the 4h threshold and still valid", () => {
    expect(AUTO_REFRESH_THRESHOLD_MS).toBe(4 * 60 * 60 * 1000)

    const almostExpired = now + AUTO_REFRESH_THRESHOLD_MS - 1
    expect(shouldRefreshSession(almostExpired, now)).toBe(true)

    const plentyLeft = now + AUTO_REFRESH_THRESHOLD_MS + 60_000
    expect(shouldRefreshSession(plentyLeft, now)).toBe(false)

    expect(shouldRefreshSession(now - 1, now)).toBe(false)
  })
})
