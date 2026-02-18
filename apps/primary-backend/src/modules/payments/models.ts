import { t } from "elysia";

export const onRampBodySchema = t.Object({
  amount: t.Number(),
});

export const onRampSuccessResponse = t.Object({
  message: t.String(),
});

export const onRampFailureResponse = t.Object({
  message: t.String(),
});

export const OnRampStatus = {
  PENDING: "PENDING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
} as const;

export type OnRampStatusType = keyof typeof OnRampStatus;