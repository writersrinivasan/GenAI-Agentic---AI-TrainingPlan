import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { CORE_TEMPLATE_NAME, CORE_TEMPLATE_DAYS } from "./seed-data";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const existing = await prisma.curriculum.findFirst({
    where: { kind: "TEMPLATE", name: CORE_TEMPLATE_NAME },
  });
  if (existing) {
    console.log(`Template "${CORE_TEMPLATE_NAME}" already exists (id=${existing.id}). Skipping seed.`);
    return;
  }

  const template = await prisma.curriculum.create({
    data: {
      kind: "TEMPLATE",
      name: CORE_TEMPLATE_NAME,
      hoursPerDay: 8,
    },
  });

  for (const day of CORE_TEMPLATE_DAYS) {
    await prisma.day.create({
      data: {
        curriculumId: template.id,
        dayNumber: day.dayNumber,
        title: day.title,
        objective: day.objective,
        topics: {
          create: day.topics.map((topic, tIdx) => ({
            order: tIdx,
            title: topic.title,
            subtopics: {
              create: topic.subtopics.map((sub, sIdx) => ({
                order: sIdx,
                title: sub.title,
                details: sub.details,
              })),
            },
          })),
        },
        labs: {
          create: day.labs.map((lab, lIdx) => ({
            order: lIdx,
            title: lab.title,
            description: lab.description,
            tools: lab.tools,
          })),
        },
        assignments: {
          create: day.assignments.map((a, aIdx) => ({
            order: aIdx,
            title: a.title,
            description: a.description,
            deliverable: a.deliverable,
          })),
        },
        quiz: day.quiz
          ? {
              create: {
                mcqCount: day.quiz.mcqCount,
                topicsCovered: day.quiz.topicsCovered,
              },
            }
          : undefined,
      },
    });
  }

  console.log(`Seeded master template "${CORE_TEMPLATE_NAME}" (id=${template.id}) with ${CORE_TEMPLATE_DAYS.length} days.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
