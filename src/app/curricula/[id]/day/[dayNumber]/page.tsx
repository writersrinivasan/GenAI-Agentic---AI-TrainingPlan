import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { blobEnabled } from "@/lib/storage";
import {
  addAssignment,
  addLab,
  addSubtopic,
  addTopic,
  deleteAssignment,
  deleteLab,
  deleteSubtopic,
  deleteTopic,
  upsertQuiz,
} from "@/app/actions";
import { CoveredCheckbox } from "@/components/CoveredCheckbox";
import { PrintButton } from "@/components/PrintButton";
import { AttachmentSection } from "@/components/AttachmentSection";
import { CodeSnippetSection } from "@/components/CodeSnippetSection";
import { Badge } from "@/components/Badge";
import { Markdown } from "@/components/Markdown";

export default async function DayPlannerPage({
  params,
}: {
  params: Promise<{ id: string; dayNumber: string }>;
}) {
  const { id: curriculumId, dayNumber: dayNumberStr } = await params;
  const dayNumber = Number(dayNumberStr);

  const curriculum = await db.curriculum.findUnique({ where: { id: curriculumId } });
  if (!curriculum) notFound();

  const day = await db.day.findUnique({
    where: { curriculumId_dayNumber: { curriculumId, dayNumber } },
    include: {
      topics: { orderBy: { order: "asc" }, include: { subtopics: { orderBy: { order: "asc" } } } },
      labs: { orderBy: { order: "asc" } },
      assignments: { orderBy: { order: "asc" } },
      quiz: true,
    },
  });
  if (!day) notFound();

  const allDayNumbers = (
    await db.day.findMany({ where: { curriculumId }, select: { dayNumber: true }, orderBy: { dayNumber: "asc" } })
  ).map((d) => d.dayNumber);
  const idx = allDayNumbers.indexOf(dayNumber);
  const prevDay = idx > 0 ? allDayNumbers[idx - 1] : null;
  const nextDay = idx >= 0 && idx < allDayNumbers.length - 1 ? allDayNumbers[idx + 1] : null;

  const labIds = day.labs.map((l) => l.id);
  const topicIds = day.topics.map((t) => t.id);

  const [dayAttachments, labAttachments, topicAttachments, daySnippets, labSnippets] = await Promise.all([
    db.attachment.findMany({ where: { entityType: "DAY", entityId: day.id }, orderBy: { createdAt: "desc" } }),
    db.attachment.findMany({ where: { entityType: "LAB", entityId: { in: labIds } }, orderBy: { createdAt: "desc" } }),
    db.attachment.findMany({ where: { entityType: "TOPIC", entityId: { in: topicIds } }, orderBy: { createdAt: "desc" } }),
    db.codeSnippet.findMany({ where: { entityType: "DAY", entityId: day.id }, orderBy: { createdAt: "desc" } }),
    db.codeSnippet.findMany({ where: { entityType: "LAB", entityId: { in: labIds } }, orderBy: { createdAt: "desc" } }),
  ]);

  const labAttachmentsByLab = new Map<string, typeof labAttachments>();
  for (const a of labAttachments) labAttachmentsByLab.set(a.entityId, [...(labAttachmentsByLab.get(a.entityId) ?? []), a]);
  const topicAttachmentsByTopic = new Map<string, typeof topicAttachments>();
  for (const a of topicAttachments) topicAttachmentsByTopic.set(a.entityId, [...(topicAttachmentsByTopic.get(a.entityId) ?? []), a]);
  const labSnippetsByLab = new Map<string, typeof labSnippets>();
  for (const s of labSnippets) labSnippetsByLab.set(s.entityId, [...(labSnippetsByLab.get(s.entityId) ?? []), s]);

  const totalSubtopics = day.topics.reduce((n, t) => n + t.subtopics.length, 0);
  const coveredSubtopics = day.topics.reduce((n, t) => n + t.subtopics.filter((s) => s.covered).length, 0);
  const progressPct = totalSubtopics > 0 ? Math.round((coveredSubtopics / totalSubtopics) * 100) : 0;

  const conceptSlugs = [
    ...new Set(
      [...day.topics.map((t) => t.conceptSlug), ...day.labs.map((l) => l.conceptSlug)].filter((s): s is string => !!s)
    ),
  ];
  const concepts = conceptSlugs.length
    ? await db.concept.findMany({ where: { slug: { in: conceptSlugs } } })
    : [];
  const conceptTitleBySlug = new Map(concepts.map((c) => [c.slug, c.title]));

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between print:hidden">
        <Link href={`/curricula/${curriculumId}`} className="text-sm text-ink-soft hover:text-primary">
          ← {curriculum!.name}
        </Link>
        <div className="flex gap-2">
          {prevDay !== null && (
            <Link href={`/curricula/${curriculumId}/day/${prevDay}`} className="rounded-full border border-line px-3 py-1.5 text-sm hover:bg-cream-soft transition-colors">
              ← Day {prevDay}
            </Link>
          )}
          {nextDay !== null && (
            <Link href={`/curricula/${curriculumId}/day/${nextDay}`} className="rounded-full border border-line px-3 py-1.5 text-sm hover:bg-cream-soft transition-colors">
              Day {nextDay} →
            </Link>
          )}
          <PrintButton />
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-2">
          <Badge color="blue">Day {day.dayNumber} of {allDayNumbers.length}</Badge>
          <span className="text-sm text-ink-soft">{curriculum!.hoursPerDay} hrs</span>
          <div className="flex items-center gap-2 flex-1 max-w-xs">
            <div className="h-2 flex-1 rounded-full bg-cream-soft overflow-hidden">
              <div className="h-full bg-emerald transition-all" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="text-xs text-ink-soft whitespace-nowrap">{coveredSubtopics}/{totalSubtopics} covered</span>
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-ink">{day.title}</h1>
        {day.objective && <p className="text-ink-soft mt-1">{day.objective}</p>}
      </div>

      {day.instructorNotes && (
        <details className="print:hidden border-2 border-dashed border-line rounded-lg bg-cream-soft/60">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-ink-soft hover:text-ink flex items-center gap-2">
            🎓 Instructor Notes <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-white border border-line">prep only, not learner-facing</span>
          </summary>
          <div className="px-4 pb-4">
            <Markdown content={day.instructorNotes} />
          </div>
        </details>
      )}

      {/* Topics & Subtopics */}
      <section>
        <h2 className="font-semibold mb-3 text-blue flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue" /> Topics to Cover
        </h2>
        <div className="space-y-4">
          {day.topics.map((topic) => (
            <div key={topic.id} className="border border-line border-l-4 border-l-blue rounded-lg bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-ink">{topic.title}</h3>
                <form action={deleteTopic} className="print:hidden">
                  <input type="hidden" name="id" value={topic.id} />
                  <input type="hidden" name="curriculumId" value={curriculumId} />
                  <input type="hidden" name="dayNumber" value={dayNumber} />
                  <button className="text-ink-soft hover:text-rose text-xs">Remove topic</button>
                </form>
              </div>
              {topic.conceptSlug && conceptTitleBySlug.has(topic.conceptSlug) && (
                <Link
                  href={`/concepts/${topic.conceptSlug}`}
                  className="inline-flex items-center gap-1 text-xs text-violet hover:underline mb-2"
                >
                  📖 Deep dive: {conceptTitleBySlug.get(topic.conceptSlug)} →
                </Link>
              )}
              <ul className="space-y-2 text-sm">
                {topic.subtopics.map((sub) => (
                  <li key={sub.id} className="flex items-start justify-between gap-3">
                    <CoveredCheckbox
                      id={sub.id}
                      curriculumId={curriculumId}
                      dayNumber={dayNumber}
                      initialCovered={sub.covered}
                      kind="subtopic"
                      label={
                        <>
                          <span className="font-medium">{sub.title}</span>
                          {sub.details && <span className="text-ink-soft"> — {sub.details}</span>}
                        </>
                      }
                    />
                    <form action={deleteSubtopic} className="print:hidden shrink-0">
                      <input type="hidden" name="id" value={sub.id} />
                      <input type="hidden" name="curriculumId" value={curriculumId} />
                      <input type="hidden" name="dayNumber" value={dayNumber} />
                      <button className="text-line hover:text-rose text-xs">✕</button>
                    </form>
                  </li>
                ))}
              </ul>

              {(topicAttachmentsByTopic.get(topic.id)?.length ?? 0) > 0 && (
                <ul className="mt-3 text-xs space-y-1 print:hidden">
                  {topicAttachmentsByTopic.get(topic.id)!.map((a) => (
                    <li key={a.id}>
                      📎 <a href={`/api/files/${a.id}`} className="hover:underline hover:text-primary" download>{a.filename}</a>
                    </li>
                  ))}
                </ul>
              )}

              <details className="mt-3 text-sm print:hidden">
                <summary className="cursor-pointer text-ink-soft hover:text-blue">+ Add subtopic / attach reference material</summary>
                <form action={addSubtopic} className="mt-2 flex flex-wrap items-end gap-2">
                  <input type="hidden" name="topicId" value={topic.id} />
                  <input type="hidden" name="curriculumId" value={curriculumId} />
                  <input type="hidden" name="dayNumber" value={dayNumber} />
                  <input name="title" placeholder="Subtopic title" required className="border border-line rounded px-2 py-1 text-sm w-56 bg-white focus:outline-none focus:ring-2 focus:ring-blue" />
                  <input name="details" placeholder="Details / notes (optional)" className="border border-line rounded px-2 py-1 text-sm w-72 bg-white focus:outline-none focus:ring-2 focus:ring-blue" />
                  <button className="rounded-full border border-blue text-blue px-3 py-1.5 text-sm hover:bg-blue-soft transition-colors">Add</button>
                </form>
                <div className="mt-2">
                  <AttachmentSection entityType="TOPIC" entityId={topic.id} curriculumId={curriculumId} dayNumber={dayNumber} attachments={[]} title="" blobEnabled={blobEnabled} />
                </div>
              </details>
            </div>
          ))}
        </div>

        <details className="mt-3 print:hidden">
          <summary className="cursor-pointer text-sm text-ink-soft hover:text-blue">+ Add new topic</summary>
          <form action={addTopic} className="mt-2 flex items-end gap-2">
            <input type="hidden" name="dayId" value={day.id} />
            <input type="hidden" name="curriculumId" value={curriculumId} />
            <input type="hidden" name="dayNumber" value={dayNumber} />
            <input name="title" placeholder="Topic title" required className="border border-line rounded px-2 py-1 text-sm w-96 bg-white focus:outline-none focus:ring-2 focus:ring-blue" />
            <button className="rounded-full border border-blue text-blue px-3 py-1.5 text-sm hover:bg-blue-soft transition-colors">+ Add Topic</button>
          </form>
        </details>
      </section>

      {/* Labs */}
      <section>
        <h2 className="font-semibold mb-3 text-amber flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber" /> Hands-on Labs
        </h2>
        <div className="space-y-3">
          {day.labs.map((lab) => (
            <div key={lab.id} className="border border-line border-l-4 border-l-amber rounded-lg bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <CoveredCheckbox
                  id={lab.id}
                  curriculumId={curriculumId}
                  dayNumber={dayNumber}
                  initialCovered={lab.covered}
                  kind="lab"
                  label={
                    <>
                      <span className="font-medium">{lab.title}</span>
                      {lab.description && <div className="text-sm text-ink-soft">{lab.description}</div>}
                      {lab.tools && <div className="text-xs text-ink-soft mt-0.5">Tools: {lab.tools}</div>}
                    </>
                  }
                />
                <form action={deleteLab} className="print:hidden shrink-0">
                  <input type="hidden" name="id" value={lab.id} />
                  <input type="hidden" name="curriculumId" value={curriculumId} />
                  <input type="hidden" name="dayNumber" value={dayNumber} />
                  <button className="text-line hover:text-rose text-xs">✕</button>
                </form>
              </div>

              {lab.conceptSlug && conceptTitleBySlug.has(lab.conceptSlug) && (
                <Link
                  href={`/concepts/${lab.conceptSlug}`}
                  className="inline-flex items-center gap-1 text-xs text-violet hover:underline mt-1"
                >
                  📖 Deep dive: {conceptTitleBySlug.get(lab.conceptSlug)} →
                </Link>
              )}

              {(labAttachmentsByLab.get(lab.id)?.length ?? 0) > 0 && (
                <ul className="mt-2 text-xs space-y-1">
                  {labAttachmentsByLab.get(lab.id)!.map((a) => (
                    <li key={a.id}>
                      📎 <a href={`/api/files/${a.id}`} className="hover:underline hover:text-primary" download>{a.filename}</a>
                    </li>
                  ))}
                </ul>
              )}

              <div className="print:hidden">
                <CodeSnippetSection
                  entityType="LAB"
                  entityId={lab.id}
                  curriculumId={curriculumId}
                  dayNumber={dayNumber}
                  snippets={labSnippetsByLab.get(lab.id) ?? []}
                />
                <details className="mt-2 text-sm">
                  <summary className="cursor-pointer text-ink-soft hover:text-amber">+ Attach starter/solution file</summary>
                  <div className="mt-2">
                    <AttachmentSection entityType="LAB" entityId={lab.id} curriculumId={curriculumId} dayNumber={dayNumber} attachments={[]} title="" blobEnabled={blobEnabled} />
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>

        <details className="mt-3 print:hidden">
          <summary className="cursor-pointer text-sm text-ink-soft hover:text-amber">+ Add new lab</summary>
          <form action={addLab} className="mt-2 space-y-2 border-2 border-dashed border-line rounded-lg p-3 bg-cream-soft/50">
            <input type="hidden" name="dayId" value={day.id} />
            <input type="hidden" name="curriculumId" value={curriculumId} />
            <input type="hidden" name="dayNumber" value={dayNumber} />
            <input name="title" placeholder="Lab title" required className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber" />
            <input name="description" placeholder="Description" className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber" />
            <input name="tools" placeholder="Tools (comma separated)" className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber" />
            <button className="rounded-full border border-amber text-amber px-3 py-1.5 text-sm hover:bg-amber-soft transition-colors">+ Add Lab</button>
          </form>
        </details>
      </section>

      {/* Assignments */}
      <section>
        <h2 className="font-semibold mb-3 text-violet flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet" /> Assignments
        </h2>
        <div className="space-y-2">
          {day.assignments.map((a) => (
            <div key={a.id} className="border border-line border-l-4 border-l-violet rounded-lg bg-white p-4 flex items-start justify-between gap-3 shadow-sm">
              <div className="text-sm">
                <div className="font-medium text-ink">{a.title}</div>
                {a.description && <div className="text-ink-soft">{a.description}</div>}
                {a.deliverable && <div className="text-xs text-ink-soft mt-0.5">Deliverable: {a.deliverable}</div>}
              </div>
              <form action={deleteAssignment} className="print:hidden shrink-0">
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="curriculumId" value={curriculumId} />
                <input type="hidden" name="dayNumber" value={dayNumber} />
                <button className="text-line hover:text-rose text-xs">✕</button>
              </form>
            </div>
          ))}
        </div>

        <details className="mt-3 print:hidden">
          <summary className="cursor-pointer text-sm text-ink-soft hover:text-violet">+ Add new assignment</summary>
          <form action={addAssignment} className="mt-2 space-y-2 border-2 border-dashed border-line rounded-lg p-3 bg-cream-soft/50">
            <input type="hidden" name="dayId" value={day.id} />
            <input type="hidden" name="curriculumId" value={curriculumId} />
            <input type="hidden" name="dayNumber" value={dayNumber} />
            <input name="title" placeholder="Assignment title" required className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet" />
            <input name="description" placeholder="Description" className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet" />
            <input name="deliverable" placeholder="Deliverable" className="w-full border border-line rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet" />
            <button className="rounded-full border border-violet text-violet px-3 py-1.5 text-sm hover:bg-violet-soft transition-colors">+ Add Assignment</button>
          </form>
        </details>
      </section>

      {/* Quiz */}
      <section>
        <h2 className="font-semibold mb-3 text-emerald flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald" /> Quiz
        </h2>
        {day.quiz ? (
          <p className="text-sm border border-line border-l-4 border-l-emerald rounded-lg bg-white p-4 shadow-sm">
            <span className="font-medium text-emerald">{day.quiz.mcqCount} MCQs</span> — {day.quiz.topicsCovered}
          </p>
        ) : (
          <p className="text-sm text-ink-soft">No quiz set for this day.</p>
        )}
        <details className="mt-2 print:hidden">
          <summary className="cursor-pointer text-sm text-ink-soft hover:text-emerald">{day.quiz ? "Edit quiz" : "+ Set quiz"}</summary>
          <form action={upsertQuiz} className="mt-2 flex flex-wrap items-end gap-2 border-2 border-dashed border-line rounded-lg p-3 bg-cream-soft/50">
            <input type="hidden" name="dayId" value={day.id} />
            <input type="hidden" name="curriculumId" value={curriculumId} />
            <input type="hidden" name="dayNumber" value={dayNumber} />
            <div className="flex flex-col">
              <label className="text-xs text-ink-soft">MCQ count</label>
              <input name="mcqCount" type="number" defaultValue={day.quiz?.mcqCount ?? 30} className="border border-line rounded px-2 py-1 text-sm w-24 bg-white focus:outline-none focus:ring-2 focus:ring-emerald" />
            </div>
            <div className="flex flex-col flex-1">
              <label className="text-xs text-ink-soft">Topics covered</label>
              <input name="topicsCovered" defaultValue={day.quiz?.topicsCovered ?? ""} className="border border-line rounded px-2 py-1 text-sm w-full bg-white focus:outline-none focus:ring-2 focus:ring-emerald" />
            </div>
            <button className="rounded-full border border-emerald text-emerald px-3 py-1.5 text-sm hover:bg-emerald-soft transition-colors">Save</button>
          </form>
        </details>
      </section>

      <div className="print:hidden">
        <CodeSnippetSection entityType="DAY" entityId={day.id} curriculumId={curriculumId} dayNumber={dayNumber} snippets={daySnippets} />
        <div className="mt-4">
          <AttachmentSection
            entityType="DAY"
            entityId={day.id}
            curriculumId={curriculumId}
            dayNumber={dayNumber}
            attachments={dayAttachments}
            title="Day-level Materials (slide deck, handouts)"
            blobEnabled={blobEnabled}
          />
        </div>
      </div>
    </div>
  );
}
