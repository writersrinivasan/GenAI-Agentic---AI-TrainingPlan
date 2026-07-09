"use client";

import { useRef, useState, useTransition } from "react";
import { upload } from "@vercel/blob/client";
import type { Attachment } from "@/generated/prisma/client";
import { uploadAttachment, deleteAttachment, recordAttachment } from "@/app/actions";

function fmtSize(bytes: number | null) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachmentSection({
  entityType,
  entityId,
  curriculumId,
  dayNumber,
  attachments,
  title = "Files & Materials",
  blobEnabled,
}: {
  entityType: string;
  entityId: string;
  curriculumId: string;
  dayNumber?: number;
  attachments: Attachment[];
  title?: string;
  blobEnabled: boolean;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDirectUpload(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const file = formData.get("file") as File | null;
      const description = String(formData.get("description") ?? "");
      if (!file || file.size === 0) return;

      try {
        const blob = await upload(`uploads/${crypto.randomUUID()}-${file.name}`, file, {
          access: "public",
          handleUploadUrl: "/api/blob-upload",
        });
        await recordAttachment({
          entityType,
          entityId,
          curriculumId,
          dayNumber,
          filename: file.name,
          url: blob.url,
          mimeType: file.type || null,
          size: file.size,
          description,
        });
        formRef.current?.reset();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      }
    });
  }

  return (
    <section>
      {title && <h2 className="font-medium mb-3 text-ink">{title}</h2>}
      {attachments.length > 0 && (
        <ul className="mb-3 divide-y divide-line border border-line rounded-lg bg-white">
          {attachments.map((a) => (
            <li key={a.id} className="flex items-center justify-between px-4 py-2 text-sm">
              <div>
                <a href={`/api/files/${a.id}`} className="font-medium text-ink hover:text-primary hover:underline" download>
                  📎 {a.filename}
                </a>
                <span className="text-ink-soft ml-2 text-xs">{fmtSize(a.size)}</span>
                {a.description && <div className="text-xs text-ink-soft">{a.description}</div>}
              </div>
              <form action={deleteAttachment}>
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="curriculumId" value={curriculumId} />
                {dayNumber !== undefined && <input type="hidden" name="dayNumber" value={dayNumber} />}
                <button className="text-rose hover:underline text-xs">Remove</button>
              </form>
            </li>
          ))}
        </ul>
      )}
      <form
        ref={formRef}
        action={blobEnabled ? handleDirectUpload : uploadAttachment}
        className="flex flex-wrap items-end gap-2 border-2 border-dashed border-line rounded-lg p-3 bg-cream-soft/50"
      >
        {!blobEnabled && (
          <>
            <input type="hidden" name="entityType" value={entityType} />
            <input type="hidden" name="entityId" value={entityId} />
            <input type="hidden" name="curriculumId" value={curriculumId} />
            {dayNumber !== undefined && <input type="hidden" name="dayNumber" value={dayNumber} />}
          </>
        )}
        <input type="file" name="file" required className="text-sm" />
        <input
          name="description"
          placeholder="Short description (optional)"
          className="border border-line rounded px-2 py-1 text-sm w-56 bg-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          disabled={pending}
          className="rounded-full bg-primary text-primary-foreground px-3 py-1.5 text-sm hover:bg-primary-hover transition-colors disabled:opacity-60"
        >
          {pending ? "Uploading…" : "Upload"}
        </button>
        {error && <span className="text-xs text-rose w-full">{error}</span>}
      </form>
    </section>
  );
}
