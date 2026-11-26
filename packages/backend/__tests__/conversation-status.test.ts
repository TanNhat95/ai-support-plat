import { describe, expect, it } from "vitest"

import {
  canVisitorSendMessage,
  CONVERSATION_STATUSES,
  isEscalated,
  isResolved,
  nextConversationStatus,
} from "../convex/lib/conversationStatus"

describe("conversation status machine", () => {
  it("exposes the three AI-support statuses", () => {
    expect(CONVERSATION_STATUSES).toEqual([
      "unresolved",
      "escalated",
      "resolved",
    ])
  })

  it("cycles unresolved → escalated → resolved → unresolved", () => {
    expect(nextConversationStatus("unresolved")).toBe("escalated")
    expect(nextConversationStatus("escalated")).toBe("resolved")
    expect(nextConversationStatus("resolved")).toBe("unresolved")
  })

  it("blocks visitor messages once resolved", () => {
    expect(canVisitorSendMessage("unresolved")).toBe(true)
    expect(canVisitorSendMessage("escalated")).toBe(true)
    expect(canVisitorSendMessage("resolved")).toBe(false)
  })

  it("detects escalated and resolved", () => {
    expect(isEscalated("escalated")).toBe(true)
    expect(isEscalated("unresolved")).toBe(false)
    expect(isResolved("resolved")).toBe(true)
    expect(isResolved("escalated")).toBe(false)
  })
})
