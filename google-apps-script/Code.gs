/**
 * Irushi & Sheshan — RSVP & Wishes → Google Sheets
 *
 * Setup:
 * 1. Open the spreadsheet → Extensions → Apps Script. Replace Code.gs with this file and save.
 * 2. Run `setup` once from the editor (choose it in the function dropdown, click Run) and allow access.
 *    This creates the "RSVP" and "Wishes" sheets with styled headers.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    Copy the Web app URL (ends in /exec) into `googleScriptUrl` in app/data.ts
 *    (or the NEXT_PUBLIC_GOOGLE_SCRIPT_URL environment variable on your host).
 * 4. After changing this script later, use Deploy → Manage deployments → Edit → Version: New version,
 *    so the same URL keeps working.
 */

const SPREADSHEET_ID = "1mg-PcS-N8A_VEw5hdE5DBEoLlAjVJVCNcvdJ1R0umvU";
const TIMEZONE = "Asia/Colombo";

const SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Invited As", "Full Name", "Attendance", "Number of Guests", "Invitation Link"],
    widths: [160, 200, 220, 130, 140, 320],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Invited As", "Name", "Wish", "Invitation Link"],
    widths: [160, 200, 220, 480, 320],
  },
};

/** Receives RSVPs and wishes from the website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = parseBody_(e);
    const type = String(data.type || "").toLowerCase();
    const config = SHEETS[type];
    if (!config) return json_({ ok: false, error: "Unknown type: " + type });

    const sheet = getSheet_(config);
    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm:ss");

    let row;
    if (type === "rsvp") {
      const attending = data.attending === true || String(data.attending).toLowerCase() === "true";
      const guests = attending ? Math.max(1, Math.min(20, parseInt(data.guests, 10) || 1)) : 0;
      row = [timestamp, clean_(data.invitedAs), clean_(data.name), attending ? "Attending" : "Not attending", guests, clean_(data.page, 500)];
    } else {
      row = [timestamp, clean_(data.invitedAs), clean_(data.name), clean_(data.message, 2000), clean_(data.page, 500)];
    }

    if (!row[2]) return json_({ ok: false, error: "Name is required" });
    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Visiting the Web app URL in a browser checks it is running (and creates the sheets if missing). */
function doGet() {
  setup();
  return json_({ ok: true, message: "Wedding RSVP & Wishes endpoint is running" });
}

/** Creates both sheets with headers. Safe to run any number of times. */
function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getSheet_(SHEETS[key]);
  });
}

/** Returns the sheet, creating it (with a styled header row) if it does not exist or is empty. */
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    const header = sheet.getRange(1, 1, 1, config.headers.length);
    header
      .setValues([config.headers])
      .setFontWeight("bold")
      .setFontColor("#8A4B39")
      .setBackground("#F8DCCD")
      .setHorizontalAlignment("center")
      .setBorder(false, false, true, false, false, false, "#C29A4E", SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
    sheet.setFrozenRows(1);
    config.widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
    if (config.name === "Wishes") sheet.getRange("D:D").setWrap(true);
  }
  return sheet;
}

function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      // not JSON — fall back to form parameters
    }
  }
  return (e && e.parameter) || {};
}

/** Trims, limits length and stops spreadsheet formula injection. */
function clean_(value, max) {
  let s = value === undefined || value === null ? "" : String(value).trim();
  s = s.slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
