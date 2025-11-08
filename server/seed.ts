import { db } from "./db";
import { products } from "@shared/schema";
import productsData from "@shared/products.json";

async function seed() {
  console.log("Seeding database...");
  
  for (const product of productsData) {
    await db.insert(products).values({
      id: product.id,
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      image: product.image,
      sizes: product.sizes,
      status: product.status,
      details: JSON.stringify(product.details),
    }).onConflictDoNothing();
  }
  
  console.log(`Seeded ${productsData.length} products`);
}

seed()
  .then(() => {
    console.log("Seeding complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  });
