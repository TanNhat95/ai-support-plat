import { describe, expect, it, vi } from "vitest"

import {
  OPERATOR_MESSAGE_ENHANCEMENT_PROMPT,
  SEARCH_INTERPRETER_PROMPT,
  SUPPORT_AGENT_PROMPT,
} from "../convex/system/ai/constants"

vi.mock("@convex-dev/agent", () => ({
  createTool: (def: unknown) => def,
  saveMessage: vi.fn(),
}))

vi.mock("../convex/_generated/api", () => ({
  internal: {
    system: {
      conversations: {
        escalate: "system.conversations.escalate",
        resolve: "system.conversations.resolve",
      },
    },
  },
  components: { agent: {}, rag: {} },
}))

vi.mock("../convex/system/ai/agents/supportAgent", () => ({
  supportAgent: {
    saveMessage: vi.fn(),
    generateText: vi.fn(),
    listMessages: vi.fn(),
  },
}))

vi.mock("../convex/system/ai/rag", () => ({
  default: {
    search: vi.fn(),
  },
}))

vi.mock("ai", () => ({
  generateText: vi.fn(),
}))

vi.mock("@ai-sdk/google", () => ({
  google: vi.fn(() => "mock-model"),
}))

describe("support agent prompts", () => {
  it("documents escalate, resolve, and search tools", () => {
    expect(SUPPORT_AGENT_PROMPT).toContain("searchTool")
    expect(SUPPORT_AGENT_PROMPT).toContain("escalateConversationTool")
    expect(SUPPORT_AGENT_PROMPT).toContain("resolveConversationTool")
    expect(SUPPORT_AGENT_PROMPT).toMatch(/NEVER provide generic advice/i)
  })

  it("keeps search interpreter from hallucinating", () => {
    expect(SEARCH_INTERPRETER_PROMPT).toMatch(/ONLY use information/i)
    expect(SEARCH_INTERPRETER_PROMPT).toMatch(/human support/i)
  })

  it("defines operator enhance prompt", () => {
    expect(OPERATOR_MESSAGE_ENHANCEMENT_PROMPT).toMatch(/Enhance/i)
    expect(OPERATOR_MESSAGE_ENHANCEMENT_PROMPT.length).toBeGreaterThan(100)
  })
})

describe("AI tools (mocked Convex)", () => {
  it("exports escalate / resolve / search tool factories", async () => {
    const { escalateConversation } = await import(
      "../convex/system/ai/tools/escalateConversation"
    )
    const { resolveConversation } = await import(
      "../convex/system/ai/tools/resolveConversation"
    )
    const { search } = await import("../convex/system/ai/tools/search")

    expect(escalateConversation).toMatchObject({
      description: expect.stringMatching(/escalate/i),
    })
    expect(resolveConversation).toMatchObject({
      description: expect.stringMatching(/resolve/i),
    })
    expect(search).toMatchObject({
      description: expect.any(String),
    })
  })
})
