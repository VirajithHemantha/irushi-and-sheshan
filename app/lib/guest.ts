// Shared guest-name logic used by the /admin link generator and the personalised invitation pages.

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Tidy whitespace and drop a leading "Dear" or a repeat of the chosen prefix the user may have typed. */
export function cleanName(name: string, prefix?: Prefix) {
  let n = name.replace(/\s+/g, " ").trim();
  n = n.replace(/^dear\s+/i, "");
  if (prefix && prefix !== "Family" && prefix !== "Dear") {
    n = n.replace(new RegExp(`^${escapeRe(prefix)}\\s*`, "i"), "");
  }
  return n.trim();
}

/**
 * Combines the prefix and guest name into the name shown on the invitation.
 * "Dear" is only a message style: the greeting already starts with "Dear", so it adds nothing here.
 */
export function displayName(prefix: Prefix, name: string) {
  const n = cleanName(name, prefix);
  if (!n) return "";
  switch (prefix) {
    case "Family":
      return /\band family$/i.test(n) ? n : `${n} and Family`;
    case "Dear":
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** Personalised invitation URL: {baseURL}/{guestName}, safely encoded. */
export function guestLink(baseUrl: string, display: string) {
  return `${baseUrl.replace(/\/+$/, "")}/${encodeURIComponent(display)}`;
}

/** Reads the guest name back out of a URL segment. */
export function guestFromSegment(raw: string) {
  let s = raw;
  try {
    s = decodeURIComponent(raw);
  } catch {
    // already decoded or malformed — use as-is
  }
  return s.replace(/\s+/g, " ").trim().slice(0, 80);
}

export function invitationMessage(display: string, link: string, groom: string, bride: string) {
  return `Dear ${display} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groom} & ${bride}

Please RSVP before 31st of December.`;
}
