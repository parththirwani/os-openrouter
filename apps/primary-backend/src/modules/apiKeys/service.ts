import type {
  CreateRandomApiKeyResponse,
  CreateApiKeyResponse,
  GetApiKeysResponse,
  DisableApiKeyResponse,
  DeleteApiKeyResponse
} from "./model"
import { prisma } from "db"

type CreateApiKeyInput = { name: string; userId: string }
type GetApiKeysInput = { userId: string }
type DisableApiKeyInput = { userId: string; apiKeyId: string; disabled: boolean }
type DeleteApiKeyInput = { userId: string; apiKeyId: string }

export abstract class ApiKeyService {
  static createRandomApiKey(): CreateRandomApiKeyResponse {
    try {
      const bytes = new Uint8Array(32)
      crypto.getRandomValues(bytes)
      const apiKey =
        "api_" +
        Array.from(bytes)
          .map(b => b.toString(16).padStart(2, "0"))
          .join("")
      return { apiKey }
    } catch (error) {
      console.error("Error generating API key:", error)
      throw new Error("Failed to generate API key")
    }
  }

  static async createApiKey(data: CreateApiKeyInput): Promise<CreateApiKeyResponse> {
    try {
      const { name, userId } = data
      const { apiKey } = this.createRandomApiKey()
      const apiKeyDb = await prisma.apiKey.create({
        data: { name, apiKey, userId }
      })
      return {
        id: apiKeyDb.id,
        apiKey
      }
    } catch (error) {
      console.error("Error creating API key:", error)
      throw new Error("Failed to create API key")
    }
  }

  static async getApiKeys(params: GetApiKeysInput): Promise<GetApiKeysResponse> {
    try {
      const { userId } = params
      const apiKeys = await prisma.apiKey.findMany({
        where: { userId, deleted: false }
      })
      return apiKeys.map(apiKey => ({
        id: apiKey.id,
        apiKey: apiKey.apiKey,
        name: apiKey.name,
        creditsConsumed: apiKey.creditsConsumed,
        lastUsed: apiKey.lastUsed,
        disabled: apiKey.disabled
      }))
    } catch (error) {
      console.error("Error fetching API keys:", error)
      throw new Error("Failed to fetch API keys")
    }
  }

  static async disableApiKey(data: DisableApiKeyInput): Promise<DisableApiKeyResponse> {
    try {
      const { userId, apiKeyId, disabled } = data
      const updated = await prisma.apiKey.update({
        where: { id: apiKeyId, userId },
        data: { disabled }
      })
      return { disabled: updated.disabled }
    } catch (error) {
      console.error("Error disabling API key:", error)
      throw new Error("Failed to update API key status")
    }
  }

  static async deleteApiKey(data: DeleteApiKeyInput): Promise<DeleteApiKeyResponse> {
    try {
      const { userId, apiKeyId } = data
      await prisma.apiKey.update({
        where: { id: apiKeyId, userId },
        data: { deleted: true }
      })
      return { deleted: true }
    } catch (error) {
      console.error("Error deleting API key:", error)
      throw new Error("Failed to delete API key")
    }
  }
}