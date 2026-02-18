import jwt from "@elysiajs/jwt"
import Elysia from "elysia"
import { ApiKeyService } from "./service"
import {
  createApiKey,
  createApiKeyResponse,
  getApiKeysResponse,
  disableApiKey,
  disableApiKeyResponse,
  deleteApiKeyResponse
} from "./model"

export const app = new Elysia({ prefix: "api-key" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET!
    })
  )
  .resolve(async ({ cookie: { auth }, status, jwt }) => {
    if (!auth) {
      return status(401)
    }

    const decoded = await jwt.verify(auth.value as string)
    if (!decoded || !decoded.userId) {
      return status(401)
    }

    return {
      userId: decoded.userId as string
    }
  })
  .post(
    "/generate",
    async ({ userId, body }) => {
      const result = await ApiKeyService.createApiKey({
        name: body.name,
        userId
      })
      return result
    },
    {
      body: createApiKey,
      response: createApiKeyResponse
    }
  )
  .get(
    "/",
    async ({ userId }) => {
      const result = await ApiKeyService.getApiKeys({ userId })
      return result
    },
    {
      response: getApiKeysResponse
    }
  )
  .put(
    "/disable/:apiKeyId",
    async ({ userId, params, body }) => {
      const result = await ApiKeyService.disableApiKey({
        userId,
        apiKeyId: params.apiKeyId,
        disabled: body.disabled
      })
      return result
    },
    {
      body: disableApiKey,
      response: disableApiKeyResponse
    }
  )
  .delete(
    "/:apiKeyId",
    async ({ userId, params }) => {
      const result = await ApiKeyService.deleteApiKey({
        userId,
        apiKeyId: params.apiKeyId
      })
      return result
    },
    {
      response: deleteApiKeyResponse
    }
  )