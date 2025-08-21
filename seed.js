/* eslint-disable */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: "Volvic Still, 6×1,5 l",
          description: "Stilles Wasser im Paket",
          priceCents: 699,
          imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format",
          category: "Still",
          subAvailable: true
        },
        {
          name: "Sprudelnd, 6×1,5 l",
          description: "Sprudelwasser",
          priceCents: 749,
          imageUrl: "https://images.unsplash.com/photo-1543900694-133f37abaaa5?q=80&w=800&auto=format",
          category: "Sprudelnd",
          subAvailable: true
        },
        {
          name: "Geschmack Lemon, 6×1,0 l",
          description: "Erfrischungsgetränk",
          priceCents: 599,
          imageUrl: "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=800&auto=format",
          category: "Mit Geschmack",
          subAvailable: true
        }
      ]
    });
    console.log("Seeded products.");
  } else {
    console.log("Products already seeded.");
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
