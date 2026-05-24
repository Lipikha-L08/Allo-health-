const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("🌱 Seeding started");

    // CLEAN (safe order)
    await prisma.reservation.deleteMany();
    await prisma.inventory.deleteMany();
    await prisma.product.deleteMany();
    await prisma.warehouse.deleteMany();

    console.log("🧹 Clean done");

    // CREATE DATA
    const product = await prisma.product.create({
      data: {
        name: "Sample Product",
        description: "Seed product",
        image: "https://example.com/img.png",
      },
    });

    const warehouse = await prisma.warehouse.create({
      data: {
        name: "Main Warehouse",
        location: "Chennai",
      },
    });

    await prisma.inventory.create({
      data: {
        productId: product.id,
        warehouseId: warehouse.id,
        totalStock: 100,
        reservedStock: 0,
      },
    });

    console.log("📦 Data inserted successfully");
  } catch (err) {
    console.error("❌ Seed error:", err);
  } finally {
    await prisma.$disconnect();
  }
}

main();