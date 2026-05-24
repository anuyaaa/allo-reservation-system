import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { cleanupExpiredReservations } from "@/lib/cleanupExpiredReservations";
const prisma = new PrismaClient();

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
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

    if (
      reservation.expiresAt < new Date()
    ) {
      return NextResponse.json(
        { error: "Reservation expired" },
        { status: 410 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.reservation.update({
        where: { id },
        data: {
          status: "CONFIRMED",
        },
      });

      await tx.inventory.update({
        where: {
          id: reservation.inventoryId,
        },
        data: {
          totalQuantity: {
            decrement: reservation.quantity,
          },
          reservedQuantity: {
            decrement: reservation.quantity,
          },
        },
      });
    });

    return NextResponse.json({
      message: "Reservation confirmed",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Confirmation failed" },
      { status: 500 }
    );
  }
}