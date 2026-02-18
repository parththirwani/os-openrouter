import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { PaymentService } from "./service";
import {
  onRampBodySchema,
  onRampSuccessResponse,
  onRampFailureResponse,
} from "./models";

export const app = new Elysia({ prefix: "payments" })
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
  .post(
    "/onramp",
    async ({ userId, status, body }) => {
      try {
        const credits = await PaymentService.onrampCredits(userId, body.amount);
        return {
          message: "Onramp successful, you have been credited " + credits,
        };
      } catch (error) {
        return status(411, {
          message: "Onramp failed: " + (error instanceof Error ? error.message : "Unknown error"),
        });
      }
    },
    {
      body: onRampBodySchema,
      response: {
        200: onRampSuccessResponse,
        411: onRampFailureResponse,
      },
    }
  );