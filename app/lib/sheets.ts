import { invitation } from "../data";

export type SheetPayload =
  | { type: "rsvp"; name: string; attending: boolean; guests: number; invitedAs?: string }
  | { type: "wish"; name: string; message: string; invitedAs?: string };

/**
 * Sends a row to the Google Apps Script web app (see google-apps-script/Code.gs).
 * Apps Script does not return CORS headers, so this is a "no-cors" simple request:
 * the response cannot be read, but a network failure still throws.
 */
export async function sendToSheet(payload: SheetPayload) {
  const url = invitation.googleScriptUrl;
  if (!url) throw new Error("Google Sheets is not connected yet (googleScriptUrl is empty).");
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, page: window.location.href }),
  });
}
