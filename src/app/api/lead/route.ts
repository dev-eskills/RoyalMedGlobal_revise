import { NextResponse } from "next/server";
import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const LeadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^\+?\d{10,15}$/, "Please enter a valid phone number")),
  email: z.string().trim().email("Please enter a valid email").max(120).optional().or(z.literal("")),
  city: optional(60),
  neetScore: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || (/^\d{1,3}$/.test(v) && Number(v) <= 720), "NEET score must be between 0 and 720"),
  country: optional(60),
  course: optional(60),
  message: optional(1000),
  source: optional(120),
  page: optional(200),
  consent: z.literal("yes", { message: "Please accept the privacy policy" }),
  company: z.string().max(0).optional(), // honeypot: must stay empty
  // Optional context from tools (eligibility result, etc.)
  context: optional(500),
});

// Footer "NMC updates & admission alerts" sign-up: email + consent only.
const NewsletterSchema = z.object({
  type: z.literal("newsletter"),
  email: z.string().trim().email("Please enter a valid email").max(120),
  consent: z.literal("yes", { message: "Please tick the box to agree to receive updates" }),
  page: optional(200),
  company: z.string().max(0).optional(), // honeypot: must stay empty
});

async function forward(payload: Record<string, unknown>) {
  const key = process.env.WEB3FORMS_KEY;
  if (!key) {
    console.log("[lead] WEB3FORMS_KEY not set, logged only:", JSON.stringify(payload));
    return;
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: key, from_name: "Royal Med Global website", ...payload }),
  });
  const json = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!res.ok || !json.success) throw new Error(`Web3Forms responded ${res.status}`);
}

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
// (Per server instance; use a shared store such as Redis/Upstash if you scale out.)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes, or call us." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body && typeof body === "object" && (body as { type?: unknown }).type === "newsletter") {
    const sub = NewsletterSchema.safeParse(body);
    if (!sub.success) {
      if (sub.error.issues.some((i) => i.path[0] === "company")) return NextResponse.json({ ok: true });
      return NextResponse.json({ ok: false, error: sub.error.issues[0]?.message ?? "Please check the form." }, { status: 422 });
    }
    try {
      await forward({ subject: "Newsletter sign-up: NMC updates & admission alerts", type: "newsletter", email: sub.data.email, page: sub.data.page });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[lead] newsletter forwarding failed", err);
      return NextResponse.json({ ok: false, error: "We couldn't save your email. Please try again later." }, { status: 502 });
    }
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 422 });
  }

  const { company: _hp, consent: _c, ...lead } = parsed.data;
  void _hp;
  void _c;
  const key = process.env.WEB3FORMS_KEY;

  if (!key) {
    console.log("[lead] WEB3FORMS_KEY not set, lead logged only:", JSON.stringify(lead));
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: `New lead: ${lead.name} (${lead.source || "website"})`,
        from_name: "Royal Med Global website",
        ...lead,
      }),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    if (!res.ok || !json.success) throw new Error(`Web3Forms responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead] forwarding failed", err, JSON.stringify(lead));
    return NextResponse.json({ ok: false, error: "We couldn't send your details. Please call or WhatsApp us." }, { status: 502 });
  }
}
