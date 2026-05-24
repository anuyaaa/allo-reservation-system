import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { cleanupExpiredReservations } from "@/lib/cleanupExpiredReservations";
const prisma = new PrismaClient();

export async function POST(
  req: Request,
  context: any
) {
  try {
    const id = context.params.id;
    await cleanupExpiredReservations();

    const reservation =
      await prisma.reservation.findUnique({
        where: { id },
      });

    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found" },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.reservation.update({
        where: { id },
        data: {
          status: "RELEASED",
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

    return NextResponse.json({
      message: "Reservation released",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Release failed" },
      { status: 500 }
    );
  }
}