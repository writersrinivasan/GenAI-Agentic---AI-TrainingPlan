import { randomUUID } from "crypto";
import { mkdir, writeFile, readFile, unlink } from "fs/promises";
import path from "path";
import { put, del } from "@vercel/blob";

const UPLOAD_ROOT = path.join(process.cwd(), "storage", "uploads");

// Uses Vercel Blob when a store is configured (required in production, since
// Vercel's serverless filesystem is ephemeral). Falls back to local disk for
// offline/local dev when no token is set. `storedPath` is either a full blob
// URL or a local-disk-relative path — readUpload/deleteUpload branch on that.
const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
export const blobEnabled = useBlob;

export async function saveUpload(file: File): Promise<{ storedPath: string; size: number }> {
  const buffer = Buffer.from(await file.arrayBuffer());

  if (useBlob) {
    const ext = path.extname(file.name);
    const blob = await put(`uploads/${randomUUID()}${ext}`, buffer, { access: "public" });
    return { storedPath: blob.url, size: buffer.length };
  }

  if (process.env.VERCEL) {
    throw new Error(
      "No Blob store connected (BLOB_READ_WRITE_TOKEN is unset) — Vercel's filesystem is read-only, so uploads can't fall back to local disk here. Connect a Blob store in the project's Storage tab."
    );
  }

  await mkdir(UPLOAD_ROOT, { recursive: true });
  const ext = path.extname(file.name);
  const storedName = `${randomUUID()}${ext}`;
  const storedPath = path.join("uploads", storedName);
  await writeFile(path.join(UPLOAD_ROOT, storedName), buffer);
  return { storedPath, size: buffer.length };
}

export async function readUpload(storedPath: string): Promise<Buffer> {
  if (storedPath.startsWith("http")) {
    const res = await fetch(storedPath);
    if (!res.ok) throw new Error(`Failed to fetch blob ${storedPath}: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  return readFile(path.join(process.cwd(), "storage", storedPath));
}

export async function deleteUpload(storedPath: string): Promise<void> {
  try {
    if (storedPath.startsWith("http")) {
      await del(storedPath);
    } else {
      await unlink(path.join(process.cwd(), "storage", storedPath));
    }
  } catch {
    // already gone, ignore
  }
}
