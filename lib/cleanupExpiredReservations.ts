import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function cleanupExpiredReservations() {

  const expiredReservations =
    await prisma.reservation.findMany({
      where: {
        status: "PENDING",
        expiresAt: {
          lt: new Date(),
        },
      },
    });

  for (const reservation of expiredReservations) {

    await prisma.$transaction(async (tx) => {

      await tx.reservation.update({
        where: {
          id: reservation.id,
        },

        data: {
          status: "EXPIRED",
        },
      });

      await tx.inventory.update({
        where: {
          id: reservation.inventoryId,
        },

        data: {
          reservedQuantity: {
            decrement: reservation.quantity,
          },
        },
      });

    });

  }

}