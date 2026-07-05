import Link from "next/link";
import { db } from "@/lib/db";
import { createBlankTemplate, deleteCurriculum } from "@/app/actions";
import { Badge } from "@/components/Badge";

export const dynamic = "force-dynamic";

function fmtDate(d: Date | null) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function DashboardPage() {
  const [templates, engagements] = await Promise.all([
    db.curriculum.findMany({
      where: { kind: "TEMPLATE" },
      include: { days: true },
      orderBy: { createdAt: "asc" },
    }),
    db.curriculum.findMany({
      where: { kind: "ENGAGEMENT" },
      include: { days: true, sourceTemplate: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge color="violet">Templates</Badge>
            </div>
            <h1 className="text-2xl font-semibold text-ink">Curriculum Templates</h1>
            <p className="text-sm text-ink-soft">
              The fixed table of contents for GenAI &amp; Agentic AI. Engagements are cloned from these and then customized.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {templates.map((t) => {
            const totalHours = t.days.length * t.hoursPerDay;
            return (
              <div key={t.id} className="border border-line border-l-4 border-l-violet rounded-lg bg-white p-5 flex flex-col gap-3 shadow-sm">
                <div>
                  <h2 className="font-medium text-ink">{t.name}</h2>
                  <p className="text-sm text-ink-soft">
                    {t.days.length} day{t.days.length === 1 ? "" : "s"} · {totalHours} hrs total
                  </p>
                </div>
                <div className="flex gap-2 text-sm">
                  <Link href={`/curricula/${t.id}`} className="rounded-full border border-line px-3 py-1.5 hover:bg-cream-soft transition-colors">
                    View / Edit ToC
                  </Link>
                  <Link
                    href={`/curricula/new?templateId=${t.id}`}
                    className="rounded-full bg-primary text-primary-foreground px-3 py-1.5 hover:bg-primary-hover transition-colors shadow-sm"
                  >
                    Use for New Engagement
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <form action={createBlankTemplate} className="mt-4 flex flex-wrap items-end gap-2 border-2 border-dashed border-line rounded-lg p-4 bg-cream-soft/50">
          <div className="flex flex-col">
            <label className="text-xs text-ink-soft">New template name</label>
            <input
              name="name"
              placeholder="e.g. GenAI & Agentic AI — 3 Month Program"
              className="border border-line rounded px-2 py-1 text-sm w-80 bg-white focus:outline-none focus:ring-2 focus:ring-violet"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs text-ink-soft">Hours / day</label>
            <input
              name="hoursPerDay"
              type="number"
              defaultValue={8}
              className="border border-line rounded px-2 py-1 text-sm w-24 bg-white focus:outline-none focus:ring-2 focus:ring-violet"
            />
          </div>
          <button className="rounded-full border border-violet text-violet px-3 py-1.5 text-sm hover:bg-violet-soft transition-colors">
            + Create Blank Template
          </button>
        </form>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge color="blue">Engagements</Badge>
            </div>
            <h1 className="text-2xl font-semibold text-ink">Engagements</h1>
            <p className="text-sm text-ink-soft">Specific deliveries — corporate batches, academic cohorts — customized from a template.</p>
          </div>
          <Link href="/curricula/new" className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary-hover transition-colors shadow-sm">
            + New Engagement
          </Link>
        </div>

        {engagements.length === 0 ? (
          <p className="text-sm text-ink-soft border border-dashed border-line rounded-lg p-6 text-center bg-cream-soft/50">
            No engagements yet. Create one from a template above.
          </p>
        ) : (
          <div className="overflow-x-auto border border-line rounded-lg bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-cream-soft text-left text-ink-soft">
                <tr>
                  <th className="px-4 py-2 font-medium">Engagement</th>
                  <th className="px-4 py-2 font-medium">Client</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Dates</th>
                  <th className="px-4 py-2 font-medium">Days</th>
                  <th className="px-4 py-2 font-medium">Based on</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {engagements.map((e) => (
                  <tr key={e.id} className="border-t border-line hover:bg-cream-soft/60 transition-colors">
                    <td className="px-4 py-2">
                      <Link href={`/curricula/${e.id}`} className="font-medium text-ink hover:text-primary hover:underline">
                        {e.name}
                      </Link>
                    </td>
                    <td className="px-4 py-2">{e.clientName || "—"}</td>
                    <td className="px-4 py-2">
                      {e.engagementType ? (
                        <Badge color={e.engagementType === "CORPORATE" ? "emerald" : "amber"}>{e.engagementType}</Badge>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-4 py-2 text-ink-soft">
                      {fmtDate(e.startDate)} → {fmtDate(e.endDate)}
                    </td>
                    <td className="px-4 py-2">{e.days.length}</td>
                    <td className="px-4 py-2 text-ink-soft">{e.sourceTemplate?.name ?? "—"}</td>
                    <td className="px-4 py-2 text-right">
                      <form action={deleteCurriculum}>
                        <input type="hidden" name="id" value={e.id} />
                        <button className="text-rose hover:underline text-xs">Delete</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
