import { sha256 } from "js-sha256";

export async function hashFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hash = sha256(buffer);
  return hash.toUpperCase();
}
