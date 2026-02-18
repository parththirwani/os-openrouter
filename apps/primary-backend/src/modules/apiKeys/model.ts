import { t } from "elysia"

export const createRandomApiKeyResponse = t.Object({
  apiKey: t.String()
})

export const createApiKey = t.Object({
  name: t.String()
})

export const createApiKeyResponse = t.Object({
  id: t.String(),
  apiKey: t.String()
})

export const getApiKeysResponse = t.Array(
  t.Object({
    id: t.String(),
    apiKey: t.String(),
    name: t.String(),
    creditsConsumed: t.Number(),
    lastUsed: t.Nullable(t.Date()),
    disabled: t.Boolean()
  })
)

export const disableApiKey = t.Object({
  disabled: t.Boolean()
})

export const disableApiKeyResponse = t.Object({
  disabled: t.Boolean()
})

export const deleteApiKeyResponse = t.Object({
  deleted: t.Boolean()
})

export const errorResponseSchema = t.Object({
  message: t.String()
})

export type CreateRandomApiKeyResponse = typeof createRandomApiKeyResponse.static
export type CreateApiKey = typeof createApiKey.static
export type CreateApiKeyResponse = typeof createApiKeyResponse.static
export type GetApiKeysResponse = typeof getApiKeysResponse.static
export type DisableApiKey = typeof disableApiKey.static
export type DisableApiKeyResponse = typeof disableApiKeyResponse.static
export type DeleteApiKeyResponse = typeof deleteApiKeyResponse.static
export type ErrorResponse = typeof errorResponseSchema.static