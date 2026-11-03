/** Billing / subscription feature gates (pure helpers — easy to unit test). */

export type SubscriptionStatus = string | undefined | null

export type ConversationStatus = "unresolved" | "escalated" | "resolved"

/** Pro plan seats when Clerk subscription.status === "active"; free = 1. */
export function maxAllowedMemberships(subscriptionStatus: SubscriptionStatus): number {
  return subscriptionStatus === "active" ? 5 : 1
}

/** Org can use AI / KB / voice premium features. */
export function hasActiveSubscription(subscriptionStatus: SubscriptionStatus): boolean {
  return subscriptionStatus === "active"
}

/**
 * Auto-reply AI runs only for unresolved conversations on an active (Pro) plan.
 * Free plan and escalated/resolved chats stay human-only.
 */
export function shouldTriggerAgent(args: {
  conversationStatus: ConversationStatus
  subscriptionStatus: SubscriptionStatus
}): boolean {
  return (
    args.conversationStatus === "unresolved" &&
    hasActiveSubscription(args.subscriptionStatus)
  )
}

/** Knowledge-base uploads require Pro. */
export function canUploadKnowledgeBase(
  subscriptionStatus: SubscriptionStatus
): boolean {
  return hasActiveSubscription(subscriptionStatus)
}

/** Operator "Enhance" rewrite requires Pro. */
export function canEnhanceOperatorMessage(
  subscriptionStatus: SubscriptionStatus
): boolean {
  return hasActiveSubscription(subscriptionStatus)
}
