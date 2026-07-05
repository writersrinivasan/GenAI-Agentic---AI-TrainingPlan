"use client";

import { useState, useTransition } from "react";
import { toggleSubtopicCovered, toggleLabCovered } from "@/app/actions";

export function CoveredCheckbox({
  id,
  curriculumId,
  dayNumber,
  initialCovered,
  kind,
  label,
}: {
  id: string;
  curriculumId: string;
  dayNumber: number;
  initialCovered: boolean;
  kind: "subtopic" | "lab";
  label: React.ReactNode;
}) {
  const [covered, setCovered] = useState(initialCovered);
  const [, startTransition] = useTransition();

  return (
    <label className="flex items-start gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={covered}
        onChange={(e) => {
          const next = e.target.checked;
          setCovered(next);
          startTransition(() => {
            const fn = kind === "subtopic" ? toggleSubtopicCovered : toggleLabCovered;
            fn(id, curriculumId, dayNumber, next);
          });
        }}
        className="mt-1 h-4 w-4"
      />
      <span className={covered ? "line-through text-ink-soft" : "text-ink"}>{label}</span>
    </label>
  );
}
