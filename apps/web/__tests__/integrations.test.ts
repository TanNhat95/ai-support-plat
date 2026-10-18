import { describe, expect, it } from "vitest"

import {
  HTML_SCRIPT,
  INTEGRATIONS,
  JAVASCRIPT_SCRIPT,
  NEXTJS_SCRIPT,
  REACT_SCRIPT,
} from "../modules/integrations/constants"

describe("dashboard integration snippets", () => {
  it("lists HTML, React, Next.js, and JavaScript targets", () => {
    expect(INTEGRATIONS.map((i) => i.id)).toEqual([
      "html",
      "react",
      "nextjs",
      "javascript",
    ])
  })

  it("embeds organization placeholder and widget script host", () => {
    for (const snippet of [
      HTML_SCRIPT,
      REACT_SCRIPT,
      NEXTJS_SCRIPT,
      JAVASCRIPT_SCRIPT,
    ]) {
      expect(snippet).toContain('data-organization-id="{{ORGANIZATION_ID}}"')
      expect(snippet).toContain("widget.js")
    }
  })
})
