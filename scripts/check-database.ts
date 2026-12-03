import "dotenv/config";
import { prisma } from "../src/database/client";

async function main() {
  const municipalities = await prisma.municipality.findMany();

  console.log("Database connection successful");
  console.log("Municipalities:", municipalities);
}

main()
  .catch((error) => {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
