const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    include: { reviews: true }
  });
  console.log("USERS IN DATABASE:");
  console.log(JSON.stringify(users, null, 2));

  const reviews = await prisma.review.findMany();
  console.log("REVIEWS IN DATABASE:");
  console.log(JSON.stringify(reviews, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
