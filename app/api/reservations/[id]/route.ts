import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(
  req: Request,
  context: any
) {
  try {

    const { id } = await context.params;

    const reservation =
      await prisma.reservation.findUnique({
        where: {
          id,
        },

        include: {
          inventory: {
            include: {
              product: true,
            },
          },
        },
      });

    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(reservation);

  } catch (error) {

    return NextResponse.json(
      { error: "Failed to fetch reservation" },
      { status: 500 }
    );

  }
}