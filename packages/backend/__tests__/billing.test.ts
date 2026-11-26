import { describe, expect, it } from "vitest"

import {
  canEnhanceOperatorMessage,
  canUploadKnowledgeBase,
  hasActiveSubscription,
  maxAllowedMemberships,
  shouldTriggerAgent,
} from "../convex/lib/billing"

describe("billing feature gates", () => {
  it("grants Pro seats when subscription is active", () => {
    expect(maxAllowedMemberships("active")).toBe(5)
    expect(maxAllowedMemberships("canceled")).toBe(1)
    expect(maxAllowedMemberships(undefined)).toBe(1)
    expect(maxAllowedMemberships(null)).toBe(1)
  })

  it("treats only active as paid", () => {
    expect(hasActiveSubscription("active")).toBe(true)
    expect(hasActiveSubscription("trialing")).toBe(false)
    expect(hasActiveSubscription(undefined)).toBe(false)
  })

  it("triggers AI only for unresolved + active plan", () => {
    expect(
      shouldTriggerAgent({
        conversationStatus: "unresolved",
        subscriptionStatus: "active",
      })
    ).toBe(true)

    expect(
      shouldTriggerAgent({
        conversationStatus: "escalated",
        subscriptionStatus: "active",
      })
    ).toBe(false)

    expect(
      shouldTriggerAgent({
        conversationStatus: "resolved",
        subscriptionStatus: "active",
      })
    ).toBe(false)

    expect(
      shouldTriggerAgent({
        conversationStatus: "unresolved",
        subscriptionStatus: undefined,
      })
    ).toBe(false)

    expect(
      shouldTriggerAgent({
        conversationStatus: "unresolved",
        subscriptionStatus: "canceled",
      })
    ).toBe(false)
  })

  it("gates knowledge base uploads and enhance behind Pro", () => {
    expect(canUploadKnowledgeBase("active")).toBe(true)
    expect(canUploadKnowledgeBase(undefined)).toBe(false)
    expect(canEnhanceOperatorMessage("active")).toBe(true)
    expect(canEnhanceOperatorMessage("inactive")).toBe(false)
  })
})
