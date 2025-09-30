
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];
  const brands = ['BrandA', 'BrandB', 'BrandC', 'BrandD'];

  for (let i = 1; i <= 10; i++) {
    const product = await prisma.products.create({
      data: {
        product_title: `Product ${i}`,
        product_description: `This is a detailed description for Product ${i}.`,
        product_category: categories[i % categories.length],
        product_price: (100 + i * 5).toString(),
        product_discountPercentage: (i + 5).toString(),
        product_rating: (Math.random() * 2 + 3).toFixed(1), // rating 3.0–5.0
        product_stock: (50 + i * 2).toString(),
        product_tags: `tag${i}, common, featured`,
        product_brand: brands[i % brands.length],
        product_sku: `SKU-${1000 + i}`,
        product_weight: `${i + 1}kg`,
        product_dimentions: { width: 10 + i, height: 15 + i, depth: 5 + i },
        product_thumbnail: `https://dummyimage.com/200x200/000/fff&text=Product+${i}`,
        review: {
          create: [
            {
              review_rating: '5',
              review_comment: `Excellent quality for Product ${i}`,
              reviewerName: 'Alice',
              reviewerEmail: `alice${i}@example.com`,
            },
            {
              review_rating: '4',
              review_comment: `Good value for Product ${i}`,
              reviewerName: 'Bob',
              reviewerEmail: `bob${i}@example.com`,
            },
            {
              review_rating: '3',
              review_comment: `Average experience with Product ${i}`,
              reviewerName: 'Charlie',
              reviewerEmail: `charlie${i}@example.com`,
            },
          ],
        },
      },
    });

    console.log(`✅ Created Product ${i} with reviews`);
  }
}

main()
  .then(async () => {
    console.log('🌱 Seeding completed successfully.');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

