export interface LeadPayload {
  name: string;
  normalizedPhone: string;
  message: string;
  pageUrl: string;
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

export type TelegramSendResult =
  | { ok: true }
  | { ok: false; status: 500 | 502; error: string };

export async function sendTelegramLead(lead: LeadPayload): Promise<TelegramSendResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return { ok: false, status: 500, error: "So‘rovni yuborish hozircha mavjud emas." };
  }

  const phoneDigits = lead.normalizedPhone.slice(1);
  const timestamp = formatTashkentTime(new Date());

  // Plain text (no parse_mode) so arbitrary user input can never break formatting
  const text = [
    "🆕 Yangi murojaat — DezOff",
    `Ism: ${lead.name}`,
    "Telefon:",
    lead.normalizedPhone,
    `Savol: ${lead.message || "—"}`,
    `Sahifa: ${lead.pageUrl || "—"}`,
    `Vaqt: ${timestamp}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        reply_markup: {
          inline_keyboard: [
            [{ text: "✈️ Telegramda yozish", url: `https://t.me/+${phoneDigits}` }],
          ],
        },
      }),
    });

    if (!response.ok) {
      return { ok: false, status: 502, error: "So‘rovni yuborishda xatolik yuz berdi." };
    }

    return { ok: true };
  } catch {
    return { ok: false, status: 502, error: "So‘rovni yuborishda tarmoq xatoligi yuz berdi." };
  }
}
