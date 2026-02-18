import { t } from "elysia";

export interface Company {
  id: string;
  name: string;
  website: string;
}

export interface Model {
  id: string;
  name: string;
  slug: string;
  company: Company;
}

export interface Provider {
  id: string;
  name: string;
  website: string;
}

export interface ModelProvider {
  id: string;
  providerId: string;
  providerName: string;
  providerWebsite: string;
  inputTokenCost: string;
  outputTokenCost: string;
}

export const getModelsResponseSchema = t.Object({
  models: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      slug: t.String(),
      company: t.Object({
        id: t.String(),
        name: t.String(),
        website: t.String(),
      }),
    })
  ),
});

export const getProvidersResponseSchema = t.Object({
  providers: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      website: t.String(),
    })
  ),
});

export const getModelProvidersResponseSchema = t.Object({
  modelProviders: t.Array(
    t.Object({
      id: t.String(),
      providerId: t.String(),
      providerName: t.String(),
      providerWebsite: t.String(),
      inputTokenCost: t.String(),
      outputTokenCost: t.String(),
    })
  ),
});

export const errorResponseSchema = t.Object({
  message: t.String(),
});