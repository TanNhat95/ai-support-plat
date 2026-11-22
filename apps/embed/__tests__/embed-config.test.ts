import { describe, expect, it } from "vitest"

import { EMBED_CONFIG } from "../config"

describe("embed loader config", () => {
  it("defaults widget URL to local widget port for development", () => {
    expect(EMBED_CONFIG.WIDGET_URL).toMatch(/localhost:3001|http/)
    expect(EMBED_CONFIG.DEFAULT_POSITION).toBe("bottom-right")
  })
})

describe("embed script contract (source)", () => {
  it("exposes AISupportWidget global API in embed.ts", async () => {
    const { readFileSync } = await import("node:fs")
    const { resolve } = await import("node:path")
    const source = readFileSync(resolve(__dirname, "../embed.ts"), "utf8")

    expect(source).toContain("AISupportWidget")
    expect(source).toContain("data-organization-id")
    expect(source).toContain("ai-support-widget-button")
    expect(source).toContain("ai-support-widget-container")
    expect(source).toMatch(/init:\s*reinit/)
    expect(source).toMatch(/\bshow,/)
    expect(source).toMatch(/\bhide,/)
    expect(source).toMatch(/\bdestroy,/)
  })
})
