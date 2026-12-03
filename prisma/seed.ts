import "dotenv/config";
import { prisma } from "../src/database/client";

const municipalities = [
  { name: "Agaete", slug: "agaete" },
  { name: "Agüimes", slug: "aguimes" },
  { name: "Artenara", slug: "artenara" },
  { name: "Arucas", slug: "arucas" },
  { name: "Firgas", slug: "firgas" },
  { name: "Gáldar", slug: "galdar" },
  { name: "Ingenio", slug: "ingenio" },
  {
    name: "La Aldea de San Nicolás",
    slug: "la-aldea-de-san-nicolas",
  },
  {
    name: "Las Palmas de Gran Canaria",
    slug: "las-palmas-de-gran-canaria",
  },
  { name: "Mogán", slug: "mogan" },
  { name: "Moya", slug: "moya" },
  {
    name: "San Bartolomé de Tirajana",
    slug: "san-bartolome-de-tirajana",
  },
  { name: "Santa Brígida", slug: "santa-brigida" },
  {
    name: "Santa Lucía de Tirajana",
    slug: "santa-lucia-de-tirajana",
  },
  {
    name: "Santa María de Guía",
    slug: "santa-maria-de-guia",
  },
  { name: "Tejeda", slug: "tejeda" },
  { name: "Telde", slug: "telde" },
  { name: "Teror", slug: "teror" },
  { name: "Valleseco", slug: "valleseco" },
  { name: "Valsequillo", slug: "valsequillo" },
  {
    name: "Vega de San Mateo",
    slug: "vega-de-san-mateo",
  },
];

async function seedMunicipalities() {
  for (const municipality of municipalities) {
    await prisma.municipality.upsert({
      where: {
        slug: municipality.slug,
      },
      update: {
        name: municipality.name,
      },
      create: municipality,
    });
  }

  console.log(`Seeded ${municipalities.length} municipalities`);
}

async function seedSources() {
  const source = {
    name: "Santa Brígida - Agenda de eventos",
    slug: "santa-brigida-events",
    baseUrl: "https://eventos.santabrigida.es",
    endpointUrl:
      "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events",
    extractorType: "THE_EVENTS_CALENDAR" as const,
  };

  await prisma.source.upsert({
    where: {
      slug: source.slug,
    },
    update: source,
    create: source,
  });

  console.log("Seeded Santa Brígida event source");
}

async function main() {
  console.log("Starting database seed...");

  await seedMunicipalities();
  await seedSources();

  console.log("Database seed completed successfully");
}

main()
  .catch((error) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
