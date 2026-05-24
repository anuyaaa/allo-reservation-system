import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { cleanupExpiredReservations } from "@/lib/cleanupExpiredReservations";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { inventoryId, quantity } = body;
    await cleanupExpiredReservations();
    const result = await prisma.$transaction(async (tx) => {
      const inventory = await tx.inventory.findUnique({
        where: {
          id: inventoryId,
        },
      });

      if (!inventory) {
        throw new Error("Inventory not found");
      }

      const available =
        inventory.totalQuantity -
        inventory.reservedQuantity;

      if (available < quantity) {
        return NextResponse.json(
          { error: "Not enough stock available" },
          { status: 409 }
        );
      }

      const reservation = await tx.reservation.create({
        data: {
          inventoryId,
          quantity,
          status: "PENDING",
          expiresAt: new Date(
            Date.now() + 10 * 60 * 1000
          ),
        },
      });

      await tx.inventory.update({
        where: {
          id: inventoryId,
        },
        data: {
          reservedQuantity: {
            increment: quantity,
          },
        },
      });

      return reservation;
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Reservation failed" },
      { status: 500 }
    );
  }
}