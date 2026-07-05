import { randomUUID } from "crypto";
import { mkdir, writeFile, readFile, unlink } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "storage", "uploads");

export async function saveUpload(file: File): Promise<{ storedPath: string; size: number }> {
  await mkdir(UPLOAD_ROOT, { recursive: true });
  const ext = path.extname(file.name);
  const storedName = `${randomUUID()}${ext}`;
  const storedPath = path.join("uploads", storedName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_ROOT, storedName), buffer);
  return { storedPath, size: buffer.length };
}

export async function readUpload(storedPath: string): Promise<Buffer> {
  return readFile(path.join(process.cwd(), "storage", storedPath));
}

export async function deleteUpload(storedPath: string): Promise<void> {
  try {
    await unlink(path.join(process.cwd(), "storage", storedPath));
  } catch {
    // already gone, ignore
  }
}
