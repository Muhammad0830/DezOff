import { NextRequest, NextResponse } from "next/server";
import {
  LEAD_LIMITS,
  cleanTextField,
  normalizeUzbekPhone,
} from "@/lib/lead-validation";

// Basic in-memory per-IP rate limiter.
// NOTE: This Map resets on serverless cold starts and is not shared across instances;
// it is only a first line of defence against burst spam.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to keep memory bounded
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, recent);
      }
    }
  }

  const recent = (ipHits.get(ip) ?? []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function formatTashkentTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat("uz-UZ", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Juda ko‘p so‘rov yuborildi. Iltimos, birozdan keyin urinib ko‘ring." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: "Noto‘g‘ri so‘rov formati." },
        { status: 400 },
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Noto‘g‘ri JSON ma’lumoti." },
      { status: 400 },
    );
  }

  const honeypot = cleanTextField(body.honeypot, LEAD_LIMITS.honeypotMax);
  if (honeypot.length > 0) {
    // Silently accept bot submissions without notifying Telegram
    return NextResponse.json({ ok: true });
  }

  const name = cleanTextField(body.name, LEAD_LIMITS.nameMax);
  const rawPhone = cleanTextField(body.phone, LEAD_LIMITS.phoneMax);
  const message = cleanTextField(body.message, LEAD_LIMITS.messageMax);
  const pageUrl = cleanTextField(body.pageUrl, LEAD_LIMITS.pageUrlMax);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Iltimos, ismingizni to‘liq kiriting." },
      { status: 400 },
    );
  }

  const normalizedPhone = normalizeUzbekPhone(rawPhone);
  if (!normalizedPhone) {
    return NextResponse.json(
      { ok: false, error: "Telefon raqamini +998 XX XXX XX XX formatida kiriting." },
      { status: 400 },
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return NextResponse.json(
      { ok: false, error: "So‘rovni yuborish hozircha mavjud emas." },
      { status: 500 },
    );
  }

  const phoneDigits = normalizedPhone.slice(1); // "998XXXXXXXXX"
  const timestamp = formatTashkentTime(new Date());

  // Plain text (no parse_mode) so arbitrary user input can never break formatting
  const text = [
    "🆕 Yangi murojaat — DezOff",
    `Ism: ${name}`,
    "Telefon:",
    normalizedPhone,
    `Savol: ${message || "—"}`,
    `Sahifa: ${pageUrl || "—"}`,
    `Vaqt: ${timestamp}`,
  ].join("\n");

  try {
    const tgResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          chat_id: chatId,
          text,
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "✈️ Telegramda yozish",
                  url: `https://t.me/+${phoneDigits}`,
                },
              ],
            ],
          },
        }),
      },
    );

    if (!tgResponse.ok) {
      return NextResponse.json(
        { ok: false, error: "So‘rovni yuborishda xatolik yuz berdi." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "So‘rovni yuborishda tarmoq xatoligi yuz berdi." },
      { status: 502 },
    );
  }
}
