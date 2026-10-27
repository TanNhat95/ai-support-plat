import { ConvexError, v } from "convex/values"
import { internalMutation, internalQuery } from "../_generated/server"
import {
  computeSessionExpiresAt,
  isSessionExpired,
  shouldRefreshSession,
} from "../lib/session"

export const refresh = internalMutation({
  args: {
    contactSessionId: v.id("contactSessions"),
  },
  handler: async (ctx, args) => {
    const contactSession = await ctx.db.get(args.contactSessionId)

    if (!contactSession) {
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Contact session not found",
      })
    }

    if (isSessionExpired(contactSession.expiresAt)) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Contact session expired",
      })
    }

    if (shouldRefreshSession(contactSession.expiresAt)) {
      const newExpiresAt = computeSessionExpiresAt()

      await ctx.db.patch(args.contactSessionId, {
        expiresAt: newExpiresAt,
      })

      return { ...contactSession, expiresAt: newExpiresAt }
    }

    return contactSession
  },
})
export const getOne = internalQuery({
  args: {
    contactSessionId: v.id("contactSessions"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.contactSessionId)
  },
})
