import type { Locale } from "@/lib/i18n";

/**
 * The six channel tiles, by key; Instagram and Messenger joined on 2026-12-05 (NAJ-1157, decision 266).
 * NAJ-1157 (2026-12-05): the two phone-system tiles (Grandstream and any SIP PBX, decision 183) and their
 * inbox rows are held until NAJ-1167's real PBX trunk call is measured; restore them by reverting the
 * BYOC hold commit.
 */
export type Channel = "phone" | "whatsapp" | "instagram" | "messenger" | "telegram" | "web";

/** Text, or [before, island, after] where the island (a figure, a Latin name) is set LTR. */
export type Text = string | readonly string[];

/**
 * Channels around one inbox (Try 3 `#hub`, mockups/try-3/index.html). The
 * tiles come in the mockup's two columns. Inbox rows are sample messages,
 * newest first; `dup` marks the second phone row, which a phone hides so
 * every channel keeps one row on a short screen.
 */
export const hubCopy = {
  ar: {
    title: "يشتغل مع قنواتك",
    lead: "كل المحادثات توصل لصندوق واحد عند فريقك. مرّر على أي قناة أو اضغطها، وشوف رسالتها وين توصل.",
    groups: ["القنوات", "قنوات ثانية"],
    channel: "قناة",
    tiles: {
      phone: "الهاتف",
      whatsapp: "واتساب",
      instagram: "إنستغرام",
      messenger: "ماسنجر",
      telegram: "تيليجرام",
      web: "دردشة الموقع",
    },
    inbox: "صندوق واحد لفريقك",
    all: "كل القنوات",
    labels: {
      phone: "الهاتف",
      whatsapp: "واتساب",
      instagram: "إنستغرام",
      messenger: "ماسنجر",
      telegram: "تيليجرام",
      web: "دردشة الموقع",
    },
    rows: [
      { ch: "telegram", who: "خالد", msg: "وصلني التأكيد، مشكورين", time: "8:15", half: "م" },
      { ch: "instagram", who: "ريم", msg: "فيه مواعيد الليلة؟", time: "7:20", half: "م" },
      { ch: "phone", who: "تحويل لأحمد", msg: "سؤال طبي، ومعه الملخص", time: "6:10", half: "م" },
      { ch: "web", who: "زائر الموقع", msg: "تفتحون يوم الجمعة؟", time: "4:20", half: "م" },
      { ch: "messenger", who: "فهد", msg: "كم سعر التنظيف؟", time: "2:45", half: "م" },
      { ch: "whatsapp", who: "نورة", msg: "أجي قبل الموعد بكم دقيقة؟", time: "1:30", half: "م" },
      { ch: "phone", who: "عميل جديد", msg: ["انحجز له تنظيف بكرة ", "4:30", " العصر"], time: "9:05", half: "ص", dup: true },
    ],
  },
  en: {
    title: "Works with your channels",
    lead: "Every conversation lands in one inbox for your team. Hover over or tap any channel to see where its messages land.",
    groups: ["Channels", "More channels"],
    channel: "Channel",
    tiles: {
      phone: "Phone",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      messenger: "Messenger",
      telegram: "Telegram",
      web: "Website chat",
    },
    inbox: "One inbox for your team",
    all: "All channels",
    labels: {
      phone: "Phone",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      messenger: "Messenger",
      telegram: "Telegram",
      web: "Website chat",
    },
    rows: [
      { ch: "telegram", who: "Khalid", msg: "Got the confirmation, thank you", time: "8:15", half: "pm" },
      { ch: "instagram", who: "Reem", msg: "Any appointments free tonight?", time: "7:20", half: "pm" },
      { ch: "phone", who: "Handed to Ahmed", msg: "Medical question, with the summary", time: "6:10", half: "pm" },
      { ch: "web", who: "Website visitor", msg: "Are you open on Friday?", time: "4:20", half: "pm" },
      { ch: "messenger", who: "Fahad", msg: "How much is a cleaning?", time: "2:45", half: "pm" },
      { ch: "whatsapp", who: "Noura", msg: "How early should I come for my appointment?", time: "1:30", half: "pm" },
      { ch: "phone", who: "New customer", msg: ["Booked a cleaning for tomorrow at ", "4:30", " pm"], time: "9:05", half: "am", dup: true },
    ],
  },
} satisfies Record<Locale, unknown>;
