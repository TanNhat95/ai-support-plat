import { describe, expect, it } from "vitest"

import { shouldTriggerAgent } from "../convex/lib/billing"
import { canVisitorSendMessage } from "../convex/lib/conversationStatus"
import { isSessionValid } from "../convex/lib/session"

function decideMessageHandling(input: {
  sessionExpiresAt: number | null
  conversationStatus: "unresolved" | "escalated" | "resolved" | null
  subscriptionStatus: string | undefined
  now?: number
}) {
  const now = input.now ?? Date.now()

  if (
    input.sessionExpiresAt === null ||
    !isSessionValid({ expiresAt: input.sessionExpiresAt }, now)
  ) {
    return { ok: false as const, error: "UNAUTHORIZED" as const }
  }

  if (!input.conversationStatus) {
    return { ok: false as const, error: "NOT_FOUND" as const }
  }

  if (!canVisitorSendMessage(input.conversationStatus)) {
    return { ok: false as const, error: "BAD_REQUEST" as const }
  }

  const runAgent = shouldTriggerAgent({
    conversationStatus: input.conversationStatus,
    subscriptionStatus: input.subscriptionStatus,
  })

  return {
    ok: true as const,
    mode: runAgent ? ("ai" as const) : ("human_only" as const),
  }
}

describe("public message create decision table", () => {
  const now = Date.UTC(2026, 10, 20, 9, 0, 0)
  const validSession = now + 60_000

  it("rejects expired sessions", () => {
    expect(
      decideMessageHandling({
        sessionExpiresAt: now - 1,
        conversationStatus: "unresolved",
        subscriptionStatus: "active",
        now,
      })
    ).toEqual({ ok: false, error: "UNAUTHORIZED" })
  })

  it("rejects missing conversations", () => {
    expect(
      decideMessageHandling({
        sessionExpiresAt: validSession,
        conversationStatus: null,
        subscriptionStatus: "active",
        now,
      })
    ).toEqual({ ok: false, error: "NOT_FOUND" })
  })

  it("rejects messages on resolved conversations", () => {
    expect(
      decideMessageHandling({
        sessionExpiresAt: validSession,
        conversationStatus: "resolved",
        subscriptionStatus: "active",
        now,
      })
    ).toEqual({ ok: false, error: "BAD_REQUEST" })
  })

  it("runs AI on free→Pro active + unresolved", () => {
    expect(
      decideMessageHandling({
        sessionExpiresAt: validSession,
        conversationStatus: "unresolved",
        subscriptionStatus: "active",
        now,
      })
    ).toEqual({ ok: true, mode: "ai" })
  })

  it("stays human-only on free plan or after escalation", () => {
    expect(
      decideMessageHandling({
        sessionExpiresAt: validSession,
        conversationStatus: "unresolved",
        subscriptionStatus: undefined,
        now,
      })
    ).toEqual({ ok: true, mode: "human_only" })

    expect(
      decideMessageHandling({
        sessionExpiresAt: validSession,
        conversationStatus: "escalated",
        subscriptionStatus: "active",
        now,
      })
    ).toEqual({ ok: true, mode: "human_only" })
  })
})
