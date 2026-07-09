import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/Badge";

export const dynamic = "force-dynamic";

export default async function ConceptsPage() {
  const concepts = await db.concept.findMany({ orderBy: { title: "asc" } });

  return (
    <div className="space-y-6">
      <div>
        <Badge color="violet">Reference Library</Badge>
        <h1 className="text-2xl font-semibold mt-2 text-ink">Concepts</h1>
        <p className="text-sm text-ink-soft mt-1">
          Cross-cutting deep dives — frameworks, architecture patterns, and engagement guidance referenced from across the curriculum. Not owned by any single day.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {concepts.map((c) => (
          <Link
            key={c.id}
            href={`/concepts/${c.slug}`}
            className="border border-line border-l-4 border-l-violet rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="font-medium text-ink">{c.title}</h2>
            {c.tags && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {c.tags.split(",").map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-violet-soft text-violet">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
