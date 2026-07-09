"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { saveUpload, deleteUpload } from "@/lib/storage";

// ---------- Curricula (templates & engagements) ----------

export async function createEngagement(formData: FormData) {
  const templateId = String(formData.get("templateId"));
  const clientName = String(formData.get("clientName") ?? "").trim();
  const engagementType = String(formData.get("engagementType") ?? "CORPORATE") as "CORPORATE" | "ACADEMIC";
  const startDateRaw = String(formData.get("startDate") ?? "");
  const hoursPerDay = Number(formData.get("hoursPerDay") ?? 8);
  const batchName = String(formData.get("batchName") ?? "").trim();

  const template = await db.curriculum.findUniqueOrThrow({
    where: { id: templateId },
    include: {
      days: {
        orderBy: { dayNumber: "asc" },
        include: {
          topics: { orderBy: { order: "asc" }, include: { subtopics: { orderBy: { order: "asc" } } } },
          labs: { orderBy: { order: "asc" } },
          assignments: { orderBy: { order: "asc" } },
          quiz: true,
        },
      },
    },
  });

  const startDate = startDateRaw ? new Date(startDateRaw) : undefined;
  const totalDays = template.days.length;
  const endDate =
    startDate && totalDays > 0 ? new Date(startDate.getTime() + (totalDays - 1) * 24 * 60 * 60 * 1000) : undefined;

  const engagement = await db.curriculum.create({
    data: {
      kind: "ENGAGEMENT",
      name: batchName || `${clientName} — ${template.name}`,
      clientName,
      engagementType,
      startDate,
      endDate,
      hoursPerDay: Number.isFinite(hoursPerDay) ? hoursPerDay : 8,
      sourceTemplateId: template.id,
      days: {
        create: template.days.map((day) => ({
          dayNumber: day.dayNumber,
          title: day.title,
          objective: day.objective,
          topics: {
            create: day.topics.map((topic) => ({
              order: topic.order,
              title: topic.title,
              subtopics: {
                create: topic.subtopics.map((sub) => ({
                  order: sub.order,
                  title: sub.title,
                  details: sub.details,
                })),
              },
            })),
          },
          labs: {
            create: day.labs.map((lab) => ({
              order: lab.order,
              title: lab.title,
              description: lab.description,
              tools: lab.tools,
            })),
          },
          assignments: {
            create: day.assignments.map((a) => ({
              order: a.order,
              title: a.title,
              description: a.description,
              deliverable: a.deliverable,
            })),
          },
          quiz: day.quiz ? { create: { mcqCount: day.quiz.mcqCount, topicsCovered: day.quiz.topicsCovered } } : undefined,
        })),
      },
    },
  });

  revalidatePath("/");
  redirect(`/curricula/${engagement.id}`);
}

export async function createBlankTemplate(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  const curriculum = await db.curriculum.create({
    data: { kind: "TEMPLATE", name, hoursPerDay: Number(formData.get("hoursPerDay") ?? 8) },
  });
  revalidatePath("/");
  redirect(`/curricula/${curriculum.id}`);
}

export async function deleteCurriculum(formData: FormData) {
  const id = String(formData.get("id"));
  await db.curriculum.delete({ where: { id } });
  revalidatePath("/");
  redirect("/");
}

export async function updateCurriculumNotes(formData: FormData) {
  const id = String(formData.get("id"));
  const notes = String(formData.get("notes") ?? "");
  await db.curriculum.update({ where: { id }, data: { notes } });
  revalidatePath(`/curricula/${id}`);
}

// ---------- Days ----------

export async function addDay(formData: FormData) {
  const curriculumId = String(formData.get("curriculumId"));
  const title = String(formData.get("title") ?? "").trim();
  const objective = String(formData.get("objective") ?? "").trim();
  if (!title) return;

  const last = await db.day.findFirst({ where: { curriculumId }, orderBy: { dayNumber: "desc" } });
  const dayNumber = (last?.dayNumber ?? 0) + 1;

  await db.day.create({ data: { curriculumId, dayNumber, title, objective } });
  revalidatePath(`/curricula/${curriculumId}`);
}

export async function updateDay(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const title = String(formData.get("title") ?? "").trim();
  const objective = String(formData.get("objective") ?? "").trim();
  await db.day.update({ where: { id }, data: { title, objective } });
  revalidatePath(`/curricula/${curriculumId}`);
}

export async function deleteDay(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  await db.day.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}`);
}

// ---------- Topics & Subtopics ----------

export async function addTopic(formData: FormData) {
  const dayId = String(formData.get("dayId"));
  const curriculumId = String(formData.get("curriculumId"));
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;
  const count = await db.topic.count({ where: { dayId } });
  await db.topic.create({ data: { dayId, title, order: count } });
  revalidatePath(`/curricula/${curriculumId}/day/${formData.get("dayNumber")}`);
}

export async function deleteTopic(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  await db.topic.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function addSubtopic(formData: FormData) {
  const topicId = String(formData.get("topicId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const title = String(formData.get("title") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  if (!title) return;
  const count = await db.subtopic.count({ where: { topicId } });
  await db.subtopic.create({ data: { topicId, title, details, order: count } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function updateSubtopic(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const title = String(formData.get("title") ?? "").trim();
  const details = String(formData.get("details") ?? "");
  await db.subtopic.update({ where: { id }, data: { title, details } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function deleteSubtopic(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  await db.subtopic.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function toggleSubtopicCovered(id: string, curriculumId: string, dayNumber: number, covered: boolean) {
  await db.subtopic.update({ where: { id }, data: { covered } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function toggleLabCovered(id: string, curriculumId: string, dayNumber: number, covered: boolean) {
  await db.lab.update({ where: { id }, data: { covered } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

// ---------- Labs ----------

export async function addLab(formData: FormData) {
  const dayId = String(formData.get("dayId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const tools = String(formData.get("tools") ?? "").trim();
  if (!title) return;
  const count = await db.lab.count({ where: { dayId } });
  await db.lab.create({ data: { dayId, title, description, tools, order: count } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function deleteLab(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  await db.lab.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

// ---------- Assignments ----------

export async function addAssignment(formData: FormData) {
  const dayId = String(formData.get("dayId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const deliverable = String(formData.get("deliverable") ?? "").trim();
  if (!title) return;
  const count = await db.assignment.count({ where: { dayId } });
  await db.assignment.create({ data: { dayId, title, description, deliverable, order: count } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function deleteAssignment(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  await db.assignment.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

// ---------- Quiz ----------

export async function upsertQuiz(formData: FormData) {
  const dayId = String(formData.get("dayId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const mcqCount = Number(formData.get("mcqCount") ?? 0);
  const topicsCovered = String(formData.get("topicsCovered") ?? "");
  await db.quiz.upsert({
    where: { dayId },
    create: { dayId, mcqCount, topicsCovered },
    update: { mcqCount, topicsCovered },
  });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

// ---------- Attachments (downloadable materials) ----------

export async function uploadAttachment(formData: FormData) {
  const entityType = String(formData.get("entityType"));
  const entityId = String(formData.get("entityId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = formData.get("dayNumber") ? String(formData.get("dayNumber")) : null;
  const description = String(formData.get("description") ?? "");
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) return;

  const { storedPath, size } = await saveUpload(file);
  await db.attachment.create({
    data: {
      entityType,
      entityId,
      filename: file.name,
      storedPath,
      mimeType: file.type || null,
      size,
      description,
    },
  });

  revalidatePath(dayNumber ? `/curricula/${curriculumId}/day/${dayNumber}` : `/curricula/${curriculumId}`);
}

// Called from the client after a direct-to-Blob upload (see AttachmentSection)
// completes — just records the resulting URL, no file bytes pass through here.
export async function recordAttachment(input: {
  entityType: string;
  entityId: string;
  curriculumId: string;
  dayNumber?: number;
  filename: string;
  url: string;
  mimeType: string | null;
  size: number;
  description: string;
}) {
  await db.attachment.create({
    data: {
      entityType: input.entityType,
      entityId: input.entityId,
      filename: input.filename,
      storedPath: input.url,
      mimeType: input.mimeType,
      size: input.size,
      description: input.description,
    },
  });

  revalidatePath(
    input.dayNumber !== undefined ? `/curricula/${input.curriculumId}/day/${input.dayNumber}` : `/curricula/${input.curriculumId}`
  );
}

export async function deleteAttachment(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = formData.get("dayNumber") ? String(formData.get("dayNumber")) : null;
  const attachment = await db.attachment.findUnique({ where: { id } });
  if (attachment) {
    await deleteUpload(attachment.storedPath);
    await db.attachment.delete({ where: { id } });
  }
  revalidatePath(dayNumber ? `/curricula/${curriculumId}/day/${dayNumber}` : `/curricula/${curriculumId}`);
}

// ---------- Code snippets ----------

export async function addCodeSnippet(formData: FormData) {
  const entityType = String(formData.get("entityType"));
  const entityId = String(formData.get("entityId"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  const title = String(formData.get("title") ?? "").trim();
  const language = String(formData.get("language") ?? "").trim();
  const code = String(formData.get("code") ?? "");
  const description = String(formData.get("description") ?? "");
  if (!title || !code) return;

  await db.codeSnippet.create({ data: { entityType, entityId, title, language, code, description } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}

export async function deleteCodeSnippet(formData: FormData) {
  const id = String(formData.get("id"));
  const curriculumId = String(formData.get("curriculumId"));
  const dayNumber = String(formData.get("dayNumber"));
  await db.codeSnippet.delete({ where: { id } });
  revalidatePath(`/curricula/${curriculumId}/day/${dayNumber}`);
}
