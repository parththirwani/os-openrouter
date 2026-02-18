import { prisma } from "db";
import { OnRampStatus } from "./models";

export abstract class PaymentService {
  static async onrampCredits(userId: string, amount: number): Promise<number> {
    try {
      const [updatedUser] = await prisma.$transaction([
        prisma.user.update({
          where: { id: userId },
          data: {
            credits: {
              increment: amount,
            },
          },
        }),

        prisma.onRampTransaction.create({
          data: {
            userId,
            amount,
            status: OnRampStatus.COMPLETED, 
          },
        }),
      ]);

      return updatedUser.credits;
    } catch (error) {
      throw new Error(
        `Failed to onramp credits: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }
}