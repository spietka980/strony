import { PrismaClient } from "@prisma/client";
import { menuSeed } from "../lib/content";
import { plnToGrosze } from "../lib/config";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.menuCategory.deleteMany();

  let sortOrder = 0;
  for (const category of menuSeed) {
    const cat = await prisma.menuCategory.create({
      data: {
        slug: category.slug,
        name: category.name,
        nameIt: category.nameIt,
        sortOrder: sortOrder++,
        items: {
          create: category.items.map((item) => ({
            slug: item.slug,
            name: item.name,
            description: item.description,
            priceGrosze: plnToGrosze(item.pricePln),
            imageUrl: item.imageUrl,
            spicy: item.spicy ?? false,
            vegetarian: item.vegetarian ?? false,
          })),
        },
      },
    });
    console.log(`Seeded category: ${cat.name}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
