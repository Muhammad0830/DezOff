import { NextRequest, NextResponse } from "next/server";
import { LEAD_LIMITS, cleanTextField, normalizeUzbekPhone } from "@/lib/lead-validation";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import { sendTelegramLead } from "@/lib/telegram";

export async function POST(req: NextRequest) {
  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { ok: false, error: "Juda ko‘p so‘rov yuborildi. Iltimos, birozdan keyin urinib ko‘ring." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "Noto‘g‘ri so‘rov formati." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Noto‘g‘ri JSON ma’lumoti." }, { status: 400 });
  }

  const honeypot = cleanTextField(body.honeypot, LEAD_LIMITS.honeypotMax);
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanTextField(body.name, LEAD_LIMITS.nameMax);
  const rawPhone = cleanTextField(body.phone, LEAD_LIMITS.phoneMax);
  const message = cleanTextField(body.message, LEAD_LIMITS.messageMax);
  const pageUrl = cleanTextField(body.pageUrl, LEAD_LIMITS.pageUrlMax);

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Iltimos, ismingizni to‘liq kiriting." }, { status: 400 });
  }

  const normalizedPhone = normalizeUzbekPhone(rawPhone);
  if (!normalizedPhone) {
    return NextResponse.json(
      { ok: false, error: "Telefon raqamini +998 XX XXX XX XX formatida kiriting." },
      { status: 400 },
    );
  }

  const result = await sendTelegramLead({ name, normalizedPhone, message, pageUrl });
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: result.status });
  }

  return NextResponse.json({ ok: true });
}
