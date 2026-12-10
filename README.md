# Wedding Invitation — Irushi & Sheshan

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation (peach, white & gold theme).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, dates, events, venue, dress code and photos are in `app/data.ts`.
Photos live in `public/a`, decorative art in `public/eucalyptus-seal`.

## Personalised links

- `/admin` — choose a prefix and guest name to generate a personalised link and WhatsApp message.
- `/{guest name}` — e.g. `/Mr.%20Sanjaya` opens the invitation addressed to that guest.

## RSVP & wishes → Google Sheets

1. Open the spreadsheet → Extensions → Apps Script, paste `google-apps-script/Code.gs`, save.
2. Run `setup` once (creates the **RSVP** and **Wishes** sheets with headers).
3. Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
4. Put the `/exec` URL in `googleScriptUrl` in `app/data.ts`, or set `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` on your host.

Wishes are saved to the sheet only; they are not shown on the website.
