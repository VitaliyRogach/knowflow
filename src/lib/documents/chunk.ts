const CHUNK_SIZE = 800;
const CHUNK_OVERLAP = 100;

export function chunkText(text: string): string[] {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  const chunks: string[] = [];
  let start = 0;

  while (start < normalized.length) {
    let end = Math.min(start + CHUNK_SIZE, normalized.length);

    if (end < normalized.length) {
      const lastSpace = normalized.lastIndexOf(" ", end);
      if (lastSpace > start + CHUNK_SIZE / 2) {
        end = lastSpace;
      }
    }

    const chunk = normalized.slice(start, end).trim();
    if (chunk.length > 50) {
      chunks.push(chunk);
    }

    start = end - CHUNK_OVERLAP;
    if (start <= 0 || end >= normalized.length) {
      if (end >= normalized.length) break;
      start = end;
    }
  }

  return chunks;
}

export function parseUploadedFile(filename: string, content: string): string {
  const ext = filename.split(".").pop()?.toLowerCase();

  if (ext === "json") {
    try {
      const parsed = JSON.parse(content);
      return typeof parsed === "string" ? parsed : JSON.stringify(parsed, null, 2);
    } catch {
      return content;
    }
  }

  return content;
}
