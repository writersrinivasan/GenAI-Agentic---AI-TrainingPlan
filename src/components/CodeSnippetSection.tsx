import type { CodeSnippet } from "@/generated/prisma/client";
import { addCodeSnippet, deleteCodeSnippet } from "@/app/actions";

export function CodeSnippetSection({
  entityType,
  entityId,
  curriculumId,
  dayNumber,
  snippets,
}: {
  entityType: string;
  entityId: string;
  curriculumId: string;
  dayNumber: number;
  snippets: CodeSnippet[];
}) {
  return (
    <div className="mt-2 space-y-2">
      {snippets.map((s) => (
        <details key={s.id} className="border border-line rounded-lg bg-white overflow-hidden">
          <summary className="cursor-pointer px-3 py-1.5 text-sm font-medium flex items-center justify-between bg-amber-soft">
            <span className="text-ink">
              🧩 {s.title} {s.language && <span className="text-ink-soft font-normal">({s.language})</span>}
            </span>
            <form
              action={deleteCodeSnippet}
              onClick={(e) => e.stopPropagation()}
            >
              <input type="hidden" name="id" value={s.id} />
              <input type="hidden" name="curriculumId" value={curriculumId} />
              <input type="hidden" name="dayNumber" value={dayNumber} />
              <button className="text-rose hover:underline text-xs">Remove</button>
            </form>
          </summary>
          <pre className="px-3 py-3 text-xs overflow-x-auto whitespace-pre-wrap bg-ink text-cream"><code>{s.code}</code></pre>
        </details>
      ))}
      <details className="text-sm">
        <summary className="cursor-pointer text-ink-soft hover:text-amber">+ Add code snippet / example</summary>
        <form action={addCodeSnippet} className="mt-2 space-y-2 border-2 border-dashed border-line rounded-lg p-3 bg-cream-soft/50">
          <input type="hidden" name="entityType" value={entityType} />
          <input type="hidden" name="entityId" value={entityId} />
          <input type="hidden" name="curriculumId" value={curriculumId} />
          <input type="hidden" name="dayNumber" value={dayNumber} />
          <div className="flex gap-2">
            <input name="title" placeholder="Snippet title" required className="border border-line rounded px-2 py-1 text-sm flex-1 bg-white focus:outline-none focus:ring-2 focus:ring-amber" />
            <input name="language" placeholder="python" className="border border-line rounded px-2 py-1 text-sm w-28 bg-white focus:outline-none focus:ring-2 focus:ring-amber" />
          </div>
          <textarea
            name="code"
            required
            rows={6}
            placeholder="Paste code here..."
            className="w-full border border-line rounded px-2 py-1 text-xs font-mono bg-white focus:outline-none focus:ring-2 focus:ring-amber"
          />
          <button className="rounded-full border border-amber text-amber px-3 py-1.5 text-sm hover:bg-amber-soft transition-colors">Save Snippet</button>
        </form>
      </details>
    </div>
  );
}
