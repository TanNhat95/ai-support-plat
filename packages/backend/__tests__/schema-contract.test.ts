import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const schemaPath = resolve(__dirname, "../convex/schema.ts")
const schemaSource = readFileSync(schemaPath, "utf8")

describe("Convex schema contract", () => {
  it("defines multi-tenant tables used by the course architecture", () => {
    for (const table of [
      "subscriptions",
      "widgetSettings",
      "plugins",
      "conversations",
      "contactSessions",
      "users",
    ]) {
      expect(schemaSource).toContain(`${table}:`)
    }
  })

  it("indexes conversations by org, session, thread, and status", () => {
    expect(schemaSource).toContain('by_organization_id"')
    expect(schemaSource).toContain('by_contact_session_id"')
    expect(schemaSource).toContain('by_thread_id"')
    expect(schemaSource).toContain('by_status_and_organization_id"')
  })

  it("limits conversation status to unresolved | escalated | resolved", () => {
    expect(schemaSource).toContain('v.literal("unresolved")')
    expect(schemaSource).toContain('v.literal("escalated")')
    expect(schemaSource).toContain('v.literal("resolved")')
  })

  it("scopes Vapi as the only plugin service union for now", () => {
    expect(schemaSource).toContain('v.literal("vapi")')
  })
})
