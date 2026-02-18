import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { ModelsService } from "./service";
import {
  getModelsResponseSchema,
  getProvidersResponseSchema,
  getModelProvidersResponseSchema,
  errorResponseSchema,
} from "./models";

export const app = new Elysia({ prefix: "models" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET!,
    })
  )
  .resolve(async ({ cookie: { auth }, status, jwt }) => {
    if (!auth) {
      return status(401);
    }

    const decoded = await jwt.verify(auth.value as string);
    if (!decoded || !decoded.userId) {
      return status(401);
    }

    return {
      userId: decoded.userId as string,
    };
  })
  .get(
    "/",
    async ({ status }) => {
      try {
        const models = await ModelsService.getModels();
        return { models };
      } catch (error) {
        return status(500, { message: "Failed to fetch models" });
      }
    },
    {
      response: {
        200: getModelsResponseSchema,
        500: errorResponseSchema,
      },
    }
  )
  .get(
    "/providers",
    async ({ status }) => {
      try {
        const providers = await ModelsService.getProviders();
        return { providers };
      } catch (error) {
        return status(500, { message: "Failed to fetch providers" });
      }
    },
    {
      response: {
        200: getProvidersResponseSchema,
        500: errorResponseSchema,
      },
    }
  )
  .get(
    "/:id/providers",
    async ({ params: { id }, status }) => {
      try {
        const modelProviders = await ModelsService.getModelProviders(id);
        return { modelProviders };
      } catch (error) {
        return status(500, { message: "Failed to fetch model providers" });
      }
    },
    {
      response: {
        200: getModelProvidersResponseSchema,
        500: errorResponseSchema,
      },
    }
  );