import { describe, expect, it, vi } from "vitest"

import { parseSecretString } from "../convex/lib/secrets"

describe("AWS Secrets Manager helpers", () => {
  it("parses JSON secret strings", () => {
    const secret = {
      SecretString: JSON.stringify({
        publicApiKey: "pk_test",
        privateApiKey: "sk_test",
      }),
    } as Parameters<typeof parseSecretString>[0]

    expect(parseSecretString<{ publicApiKey: string }>(secret)).toEqual({
      publicApiKey: "pk_test",
      privateApiKey: "sk_test",
    })
  })

  it("returns null for missing or invalid secret payloads", () => {
    expect(
      parseSecretString({ SecretString: undefined } as never)
    ).toBeNull()
    expect(parseSecretString({ SecretString: "{not-json" } as never)).toBeNull()
  })

  it("can mock Secrets Manager client without AWS credentials", async () => {
    const send = vi.fn().mockResolvedValue({
      SecretString: JSON.stringify({ publicApiKey: "pk_mock" }),
    })

    vi.doMock("@aws-sdk/client-secrets-manager", () => ({
      SecretsManagerClient: class {
        send = send
      },
      GetSecretValueCommand: class {
        input: unknown
        constructor(input: unknown) {
          this.input = input
        }
      },
      CreateSecretCommand: class {},
      PutSecretValueCommand: class {},
      ResourceExistsException: class extends Error {},
    }))

    expect(
      parseSecretString({
        SecretString: JSON.stringify({ publicApiKey: "pk_mock" }),
      } as never)
    ).toEqual({ publicApiKey: "pk_mock" })
  })
})
