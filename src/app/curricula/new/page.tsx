import { db } from "@/lib/db";
import { createEngagement } from "@/app/actions";
import { Badge } from "@/components/Badge";

const fieldClass =
  "w-full border border-line rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary";

export default async function NewEngagementPage({
  searchParams,
}: {
  searchParams: Promise<{ templateId?: string }>;
}) {
  const { templateId } = await searchParams;
  const templates = await db.curriculum.findMany({
    where: { kind: "TEMPLATE" },
    include: { days: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="max-w-2xl">
      <Badge color="blue">New Engagement</Badge>
      <h1 className="text-2xl font-semibold mt-2 mb-1 text-ink">Set up a new delivery</h1>
      <p className="text-sm text-ink-soft mb-6">
        Clones the selected template so you can freely customize this specific delivery without touching the master ToC.
      </p>

      <form action={createEngagement} className="space-y-4 bg-white border border-line rounded-xl p-6 shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-1 text-ink">Base template</label>
          <select name="templateId" defaultValue={templateId} required className={fieldClass}>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.days.length} days)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-ink">Client / College name</label>
            <input name="clientName" placeholder="e.g. Hexaware" required className={fieldClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-ink">Engagement type</label>
            <select name="engagementType" className={fieldClass}>
              <option value="CORPORATE">Corporate</option>
              <option value="ACADEMIC">Academic</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-ink">Batch / cohort name (optional)</label>
          <input
            name="batchName"
            placeholder="e.g. Hexaware — Freshers Batch 3, July 2026"
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-ink">Start date</label>
            <input name="startDate" type="date" className={fieldClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-ink">Hours / day</label>
            <input name="hoursPerDay" type="number" defaultValue={8} className={fieldClass} />
          </div>
        </div>

        <button type="submit" className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors shadow-sm">
          Create Engagement
        </button>
      </form>
    </div>
  );
}
