import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  await prisma.reservation.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.product.deleteMany();
  await prisma.warehouse.deleteMany();

  // Create Products
  const iphone = await prisma.product.create({
    data: {
      name: "iPhone 15",
      description: "Apple smartphone",
    },
  });

  const nike = await prisma.product.create({
    data: {
      name: "Nike Air Max",
      description: "Running shoes",
    },
  });

  const airpods = await prisma.product.create({
    data: {
      name: "AirPods Pro",
      description: "Wireless earbuds",
    },
  });

  const protein = await prisma.product.create({
    data: {
      name: "Whey Protein",
      description: "Protein supplement",
    },
  });

  const keyboard = await prisma.product.create({
    data: {
      name: "Mechanical Keyboard",
      description: "RGB gaming keyboard",
    },
  });

  // Create Warehouses
  const warehouse1 = await prisma.warehouse.create({
    data: {
      name: "Chennai Warehouse",
      location: "Chennai",
    },
  });

  const warehouse2 = await prisma.warehouse.create({
    data: {
      name: "Bangalore Warehouse",
      location: "Bangalore",
    },
  });

  // Inventory Records
  await prisma.inventory.createMany({
    data: [
      {
        productId: iphone.id,
        warehouseId: warehouse1.id,
        totalQuantity: 10,
      },
      {
        productId: nike.id,
        warehouseId: warehouse1.id,
        totalQuantity: 15,
      },
      {
        productId: airpods.id,
        warehouseId: warehouse2.id,
        totalQuantity: 20,
      },
      {
        productId: protein.id,
        warehouseId: warehouse2.id,
        totalQuantity: 12,
      },
      {
        productId: keyboard.id,
        warehouseId: warehouse1.id,
        totalQuantity: 8,
      },
    ],
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });