import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { blobEnabled } from "@/lib/storage";
import { addDay, deleteCurriculum, deleteDay, updateCurriculumNotes } from "@/app/actions";
import { AttachmentSection } from "@/components/AttachmentSection";
import { Badge } from "@/components/Badge";
import { Markdown } from "@/components/Markdown";

function fmtDate(d: Date | null) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function CurriculumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const curriculum = await db.curriculum.findUnique({
    where: { id },
    include: {
      sourceTemplate: true,
      days: {
        orderBy: { dayNumber: "asc" },
        include: { topics: { include: { subtopics: true } }, labs: true, assignments: true, quiz: true },
      },
    },
  });
  if (!curriculum) notFound();

  const attachments = await db.attachment.findMany({
    where: { entityType: "CURRICULUM", entityId: curriculum.id },
    orderBy: { createdAt: "desc" },
  });

  const isEngagement = curriculum.kind === "ENGAGEMENT";

  return (
    <div className="space-y-8">
      <Link href="/" className="text-sm text-ink-soft hover:text-primary">
        ← Dashboard
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge color={isEngagement ? "blue" : "violet"}>{curriculum.kind}</Badge>
            {curriculum.engagementType && (
              <Badge color={curriculum.engagementType === "CORPORATE" ? "emerald" : "amber"}>{curriculum.engagementType}</Badge>
            )}
          </div>
          <h1 className="text-2xl font-semibold text-ink">{curriculum.name}</h1>
          <p className="text-sm text-ink-soft mt-1">
            {curriculum.clientName && <>Client: {curriculum.clientName} · </>}
            {curriculum.days.length} days · {curriculum.hoursPerDay} hrs/day
            {curriculum.startDate && (
              <>
                {" "}
                · {fmtDate(curriculum.startDate)} → {fmtDate(curriculum.endDate)}
              </>
            )}
            {curriculum.sourceTemplate && (
              <>
                {" "}
                · based on{" "}
                <Link href={`/curricula/${curriculum.sourceTemplate.id}`} className="underline hover:text-primary">
                  {curriculum.sourceTemplate.name}
                </Link>
              </>
            )}
          </p>
        </div>
        <form action={deleteCurriculum}>
          <input type="hidden" name="id" value={curriculum.id} />
          <button className="text-rose hover:underline text-xs">Delete this {curriculum.kind.toLowerCase()}</button>
        </form>
      </div>

      <section>
        <h2 className="font-medium mb-3 text-ink">Days</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.days.map((day) => {
            const subtopicCount = day.topics.reduce((n, t) => n + t.subtopics.length, 0);
            const coveredCount = day.topics.reduce((n, t) => n + t.subtopics.filter((s) => s.covered).length, 0);
            return (
              <div key={day.id} className="border border-line border-l-4 border-l-blue rounded-lg bg-white p-4 flex flex-col gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue">Day {day.dayNumber}</span>
                  <form action={deleteDay}>
                    <input type="hidden" name="id" value={day.id} />
                    <input type="hidden" name="curriculumId" value={curriculum.id} />
                    <button className="text-ink-soft hover:text-rose text-xs">✕</button>
                  </form>
                </div>
                <h3 className="font-medium leading-snug text-ink">{day.title}</h3>
                <p className="text-xs text-ink-soft flex-1">
                  {day.topics.length} topics · {subtopicCount} subtopics ({coveredCount} covered) · {day.labs.length} labs ·{" "}
                  {day.assignments.length} assignments{day.quiz ? " · quiz set" : ""}
                </p>
                <Link
                  href={`/curricula/${curriculum.id}/day/${day.dayNumber}`}
                  className="text-sm rounded-full bg-primary text-primary-foreground text-center px-3 py-1.5 hover:bg-primary-hover transition-colors shadow-sm"
                >
                  Open Day Planner
                </Link>
              </div>
            );
          })}
        </div>

        <form action={addDay} className="mt-4 flex flex-wrap items-end gap-2 border-2 border-dashed border-line rounded-lg p-4 bg-cream-soft/50">
          <input type="hidden" name="curriculumId" value={curriculum.id} />
          <div className="flex flex-col">
            <label className="text-xs text-ink-soft">New day title</label>
            <input
              name="title"
              placeholder="e.g. Week 3 — Evaluation & Guardrails"
              className="border border-line rounded px-2 py-1 text-sm w-96 bg-white focus:outline-none focus:ring-2 focus:ring-blue"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs text-ink-soft">Objective (optional)</label>
            <input
              name="objective"
              placeholder="What learners should be able to do by end of day"
              className="border border-line rounded px-2 py-1 text-sm w-96 bg-white focus:outline-none focus:ring-2 focus:ring-blue"
            />
          </div>
          <button className="rounded-full border border-blue text-blue px-3 py-1.5 text-sm hover:bg-blue-soft transition-colors">+ Add Day</button>
        </form>
      </section>

      <section>
        <h2 className="font-medium mb-3 text-ink">Notes{!isEngagement && curriculum.notes ? " — Design Arc" : ""}</h2>
        {curriculum.notes && (
          <div className="border border-line rounded-xl bg-white p-6 shadow-sm mb-3">
            <Markdown content={curriculum.notes} />
          </div>
        )}
        <details open={!curriculum.notes}>
          <summary className="cursor-pointer text-sm text-ink-soft hover:text-primary">
            {curriculum.notes ? "Edit notes" : "+ Add notes"}
          </summary>
          <form action={updateCurriculumNotes} className="mt-2 flex flex-col gap-2">
            <input type="hidden" name="id" value={curriculum.id} />
            <textarea
              name="notes"
              defaultValue={curriculum.notes ?? ""}
              rows={6}
              placeholder="Free-form notes (markdown supported) — POC contacts, access constraints, tool substitutions (e.g. Azure OpenAI instead of OpenAI), design rationale, etc."
              className="border border-line rounded-lg px-3 py-2 text-sm w-full bg-white focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
            <button className="self-start rounded-full border border-line px-3 py-1.5 text-sm hover:bg-cream-soft transition-colors">Save Notes</button>
          </form>
        </details>
      </section>

      <AttachmentSection
        entityType="CURRICULUM"
        entityId={curriculum.id}
        curriculumId={curriculum.id}
        attachments={attachments}
        title="Overall Materials (full syllabus PDF/PPT, contracts, etc.)"
        blobEnabled={blobEnabled}
      />
    </div>
  );
}
