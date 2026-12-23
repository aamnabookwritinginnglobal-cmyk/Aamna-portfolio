import { schema, fields } from "../../../lib/contact";
const attempts = new Map<string, { count: number; end: number }>();
const fail = (status: number) => Response.json({ error: true }, { status });
export async function POST(req: Request) {
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  const now = Date.now();
  for (const [k, v] of attempts) if (v.end <= now) attempts.delete(k);
  const rate = attempts.get(ip) || { count: 0, end: now + 600000 };
  attempts.set(ip, rate);
  if (++rate.count > 5) return fail(429);
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 32000
  )
    return fail(400);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(400);
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return fail(503);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: parsed.data.email,
        subject: "AAMNA.DEV enquiry",
        text: Object.entries(fields)
          .map(
            ([k, label]) =>
              label + " — " + (parsed.data[k as keyof typeof fields] || ""),
          )
          .join("\n"),
      }),
    });
    const { id } = await result.json();
    return result.ok && id ? Response.json({ id }) : fail(502);
  } catch {
    return fail(502);
  }
}
