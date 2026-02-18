import { prisma } from "db";
import type { Model, Provider, ModelProvider } from "./models";

export abstract class ModelsService {
  static async getModels(): Promise<Model[]> {
    try {
      const models = await prisma.model.findMany({
        include: {
          company: true,
        },
      });

      return models.map((model) => ({
        id: model.id.toString(),
        name: model.name,
        slug: model.slug,
        company: {
          id: model.company.id.toString(),
          name: model.company.name,
          website: model.company.website,
        },
      }));
    } catch (error) {
      throw new Error(
        `Failed to fetch models: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }

  static async getProviders(): Promise<Provider[]> {
    try {
      const providers = await prisma.provider.findMany();

      return providers.map((provider) => ({
        id: provider.id.toString(),
        name: provider.name,
        website: provider.website,
      }));
    } catch (error) {
      throw new Error(
        `Failed to fetch providers: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }

  static async getModelProviders(modelId: string): Promise<ModelProvider[]> {
    try {
      const mappings = await prisma.modelProviderMapping.findMany({
        where: {
          modelId,
        },
        include: {
          provider: true,
        },
      });

      return mappings.map((mapping) => ({
        id: mapping.id.toString(),
        providerId: mapping.provider.id.toString(),
        providerName: mapping.provider.name,
        providerWebsite: mapping.provider.website,
        inputTokenCost: mapping.inputTokenCost.toString(),
        outputTokenCost: mapping.outputTokenCost.toString(),
      }));
    } catch (error) {
      throw new Error(
        `Failed to fetch model providers: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }
}