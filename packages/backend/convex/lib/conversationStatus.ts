/** Conversation status machine used by dashboard + AI tools. */

export const CONVERSATION_STATUSES = [
  "unresolved",
  "escalated",
  "resolved",
] as const

export type ConversationStatus = (typeof CONVERSATION_STATUSES)[number]

/** Cycle: unresolved → escalated → resolved → unresolved */
export function nextConversationStatus(
  current: ConversationStatus
): ConversationStatus {
  switch (current) {
    case "unresolved":
      return "escalated"
    case "escalated":
      return "resolved"
    case "resolved":
      return "unresolved"
    default: {
      const _exhaustive: never = current
      return _exhaustive
    }
  }
}

export function canVisitorSendMessage(status: ConversationStatus): boolean {
  return status !== "resolved"
}

export function isEscalated(status: ConversationStatus): boolean {
  return status === "escalated"
}

export function isResolved(status: ConversationStatus): boolean {
  return status === "resolved"
}
