import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Badge } from "@/components/Badge";
import { Markdown } from "@/components/Markdown";

export default async function ConceptDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = await db.concept.findUnique({ where: { slug } });
  if (!concept) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/concepts" className="text-sm text-ink-soft hover:text-primary">
        ← Concepts
      </Link>

      <div>
        <Badge color="violet">Concept</Badge>
        <h1 className="text-2xl font-semibold mt-2 text-ink">{concept.title}</h1>
        {concept.tags && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {concept.tags.split(",").map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-violet-soft text-violet">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="border border-line rounded-xl bg-white p-6 shadow-sm">
        <Markdown content={concept.body} />
      </div>
    </div>
  );
}
