import { describe, expect, it } from "vitest"

import {
  CONTACT_SESSION_KEY,
  WIDGET_SCREENS,
} from "../modules/widget/constants"

describe("widget screen router contract", () => {
  it("includes auth, chat, voice, inbox, and contact screens", () => {
    expect(WIDGET_SCREENS).toEqual(
      expect.arrayContaining([
        "error",
        "loading",
        "selection",
        "voice",
        "auth",
        "inbox",
        "chat",
        "contact",
      ])
    )
    expect(WIDGET_SCREENS).toHaveLength(8)
  })

  it("namespaces contact session storage per product brand", () => {
    expect(CONTACT_SESSION_KEY).toBe("ai_support_contact_session")
  })
})
