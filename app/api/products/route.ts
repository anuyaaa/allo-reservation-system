import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { cleanupExpiredReservations } from "@/lib/cleanupExpiredReservations";
const prisma = new PrismaClient();

export async function GET() {
  try {
    await cleanupExpiredReservations();
    const products = await prisma.inventory.findMany({
      include: {
        product: true,
        warehouse: true,
      },
    });

    const formattedProducts = products.map((item) => ({
      inventoryId: item.id,
      productName: item.product.name,
      warehouseName: item.warehouse.name,
      totalQuantity: item.totalQuantity,
      reservedQuantity: item.reservedQuantity,
      availableQuantity:
        item.totalQuantity - item.reservedQuantity,
    }));

    return NextResponse.json(formattedProducts);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}