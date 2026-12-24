export async function GET() {
  return new Response("OAuth provisioning is unavailable on this endpoint.", { status: 410, headers: { "Cache-Control": "no-store" } });
}
