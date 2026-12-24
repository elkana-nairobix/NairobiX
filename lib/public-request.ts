// Best-effort per-process protection; enforce distributed limits at the edge too.
const windows = new Map<string, { count: number; expires: number }>();
export function allowPublicRequest(request: Request, scope: string, limit = 20): boolean {
  const now = Date.now();
  for (const [key, value] of windows) if (value.expires <= now) windows.delete(key);
  // Only trust this header when the deployment overwrites it at its trusted edge.
  const ip = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
  const key = `${scope}:${ip}`;
  const current = windows.get(key);
  if (current && current.expires > now) {
    if (current.count >= limit) return false;
    current.count++;
  } else {
    if (windows.size >= 10000) return false;
    windows.set(key, { count: 1, expires: now + 60_000 });
  }
  return true;
}

export async function readLimitedJson(request: Request, maxBytes = 32768): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) { await reader.cancel(); throw new Error("Body too large"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes));
}
