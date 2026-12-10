// All invitation content lives here — edit this file to personalise the template.

// Peach, white & gold palette
export const C = {
  bg: "#FFFAF6", // warm white page background
  ink: "#4A3A35", // body text
  primary: "#B0684F", // deep peach — headings & accents
  primaryDark: "#8A4B39",
  primaryMid: "#C47D64",
  primaryDeep: "#9C5A45",
  peach: "#E9A88C", // soft peach accent
  peachLight: "#F8DCCD",
  gold: "#C29A4E",
  goldLight: "#E0C68E",
  muted: "#8A726B",
  card: "#FFFFFF",
  cream: "#FFF5EE",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Irushi",
  groom: "Sheshan",
  brideFull: "Irushi Manodara",
  groomFull: "Sheshan Dasanayaka",
  initials: ["I", "S"] as const,
  brideParents: "Mr. & Mrs. Manodara",
  groomParents: "Mr. & Mrs. Dasanayaka",

  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links.
  // TODO: the ceremony time is not confirmed yet — update the times below and `time` in events.
  weddingStart: "2026-01-18T09:00:00+05:30",
  weddingEnd: "2026-01-18T23:00:00+05:30",
  dateLong: "Sunday, January 18, 2026",
  dateShort: "18 . 01 . 26",
  rsvpBy: "Kindly respond at your earliest convenience",
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/a/d.jpeg" as string | null,
  storyPhoto: "/a/c.jpeg" as string | null,
  storyWidePhoto: "/a/b.jpeg" as string | null,
  footerPhoto: "/a/a.jpeg" as string | null,

  events: [
    {
      icon: "rings",
      title: "WEDDING CEREMONY",
      time: "Time to be announced",
      place: "Saminro Grand Palace",
      detail: "Makola, Kiribathgoda",
    },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in soft peach, ivory, white or gold would be lovely.",
    palette: ["#E9A88C", "#F8DCCD", "#FFFFFF", "#E0C68E", "#C29A4E"],
  },

  venue: {
    name: "Saminro Grand Palace",
    address: "Makola, Kiribathgoda, Sri Lanka",
  },

  // Google Apps Script Web App URL that writes RSVPs & wishes to Google Sheets.
  // Paste the deployed URL here (or set NEXT_PUBLIC_GOOGLE_SCRIPT_URL on your host).
  googleScriptUrl: process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "",
};
