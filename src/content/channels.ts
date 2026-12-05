/**
 * NAJ-1157 (2026-12-05): how WhatsApp really connects, said the same way on every page. The approved line
 * (Haroon's coordinator) is "Web link + WhatsApp through your own Meta Business app, set up by hand."; its
 * WhatsApp wording is used here exactly, and the Arabic is its spoken Najdi equivalent (Sultan's native
 * check pending).
 *
 * In a channel LIST the list stays whole and only the WhatsApp item gains this wording, so it never reads
 * as if web chat and WhatsApp were the only channels. Production connects WhatsApp only through the
 * business's own Meta Business app, by hand: there is no one-click WhatsApp or embedded signup, and voice
 * from a web link is off. Do not out-claim this anywhere on the site.
 */
const viaMeta = {
  en: "through your own Meta Business app, set up by hand",
  ar: "عن طريق تطبيق Meta Business حقّك، ويتجهّز يدوي",
} as const;

/** Right after the WhatsApp item in a channel list: "WhatsApp (through your own …, set up by hand)". */
export const whatsappVia = {
  en: `(${viaMeta.en})`,
  ar: `(${viaMeta.ar})`,
} as const;

/** The same wording as a sentence of its own, for a spot already headed "WhatsApp". */
export const whatsappSetup = {
  en: `${viaMeta.en.charAt(0).toUpperCase()}${viaMeta.en.slice(1)}.`,
  ar: `${viaMeta.ar}.`,
} as const;
