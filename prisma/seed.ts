import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { CORE_TEMPLATE_NAME, CORE_TEMPLATE_DAYS, CORE_TEMPLATE_NOTES, SeedDay } from "./seed-data";
import { CONCEPTS } from "./concepts-data";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function createTemplate() {
  const template = await prisma.curriculum.create({
    data: {
      kind: "TEMPLATE",
      name: CORE_TEMPLATE_NAME,
      hoursPerDay: 8,
      notes: CORE_TEMPLATE_NOTES,
    },
  });

  for (const day of CORE_TEMPLATE_DAYS) {
    await prisma.day.create({
      data: {
        curriculumId: template.id,
        dayNumber: day.dayNumber,
        title: day.title,
        objective: day.objective,
        instructorNotes: day.instructorNotes,
        topics: {
          create: day.topics.map((topic, tIdx) => ({
            order: tIdx,
            title: topic.title,
            conceptSlug: topic.conceptSlug,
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
            conceptSlug: lab.conceptSlug,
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

// Reconciles one already-seeded Day's Topics (+ Subtopics) against seed-data.ts:
// deletes rows no longer present (by title), updates matches, creates new ones.
// Safe to re-run whenever the wiki/seed content changes.
async function reconcileDay(existingDayId: string, day: SeedDay) {
  await prisma.day.update({
    where: { id: existingDayId },
    data: { title: day.title, objective: day.objective, instructorNotes: day.instructorNotes },
  });

  const existingTopics = await prisma.topic.findMany({ where: { dayId: existingDayId }, include: { subtopics: true } });
  const newTopicTitles = new Set(day.topics.map((t) => t.title));

  for (const stale of existingTopics.filter((t) => !newTopicTitles.has(t.title))) {
    await prisma.topic.delete({ where: { id: stale.id } });
  }

  for (const [tIdx, topic] of day.topics.entries()) {
    const existing = existingTopics.find((t) => t.title === topic.title);
    if (existing) {
      await prisma.topic.update({ where: { id: existing.id }, data: { order: tIdx, conceptSlug: topic.conceptSlug } });

      const newSubTitles = new Set(topic.subtopics.map((s) => s.title));
      for (const staleSub of existing.subtopics.filter((s) => !newSubTitles.has(s.title))) {
        await prisma.subtopic.delete({ where: { id: staleSub.id } });
      }
      for (const [sIdx, sub] of topic.subtopics.entries()) {
        const existingSub = existing.subtopics.find((s) => s.title === sub.title);
        if (existingSub) {
          await prisma.subtopic.update({ where: { id: existingSub.id }, data: { order: sIdx, details: sub.details } });
        } else {
          await prisma.subtopic.create({ data: { topicId: existing.id, order: sIdx, title: sub.title, details: sub.details } });
        }
      }
    } else {
      await prisma.topic.create({
        data: {
          dayId: existingDayId,
          order: tIdx,
          title: topic.title,
          conceptSlug: topic.conceptSlug,
          subtopics: { create: topic.subtopics.map((s, sIdx) => ({ order: sIdx, title: s.title, details: s.details })) },
        },
      });
    }
  }

  const existingLabs = await prisma.lab.findMany({ where: { dayId: existingDayId } });
  const newLabTitles = new Set(day.labs.map((l) => l.title));
  for (const stale of existingLabs.filter((l) => !newLabTitles.has(l.title))) {
    await prisma.lab.delete({ where: { id: stale.id } });
  }
  for (const [lIdx, lab] of day.labs.entries()) {
    const existing = existingLabs.find((l) => l.title === lab.title);
    if (existing) {
      await prisma.lab.update({
        where: { id: existing.id },
        data: { order: lIdx, description: lab.description, tools: lab.tools, conceptSlug: lab.conceptSlug },
      });
    } else {
      await prisma.lab.create({
        data: { dayId: existingDayId, order: lIdx, title: lab.title, description: lab.description, tools: lab.tools, conceptSlug: lab.conceptSlug },
      });
    }
  }
}

async function enrichExistingTemplate(templateId: string) {
  await prisma.curriculum.update({ where: { id: templateId }, data: { notes: CORE_TEMPLATE_NOTES } });

  for (const day of CORE_TEMPLATE_DAYS) {
    const existingDay = await prisma.day.findUnique({
      where: { curriculumId_dayNumber: { curriculumId: templateId, dayNumber: day.dayNumber } },
    });
    if (!existingDay) continue;
    await reconcileDay(existingDay.id, day);
  }

  console.log(`Reconciled existing template (id=${templateId}) with the latest seed content.`);
}

async function upsertConcepts() {
  for (const concept of CONCEPTS) {
    await prisma.concept.upsert({
      where: { slug: concept.slug },
      create: concept,
      update: { title: concept.title, tags: concept.tags, body: concept.body },
    });
  }
  console.log(`Upserted ${CONCEPTS.length} concept reference pages.`);
}

async function main() {
  const existing = await prisma.curriculum.findFirst({
    where: { kind: "TEMPLATE", name: CORE_TEMPLATE_NAME },
  });

  if (existing) {
    await enrichExistingTemplate(existing.id);
  } else {
    await createTemplate();
  }

  await upsertConcepts();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
