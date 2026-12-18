/* Receives RSVPs from the invitation page and adds one row per reply.
   Deployed as a web app: Execute as Me, Who has access: Anyone. */
const SHEET_ID = '1Z3OipdqWdjl7I6dzlZC5oJA7qbWEuNS2MSn-cYBRWc8';

// keeps text as text: stops Sheets from treating a reply as a formula or dropping a phone number's leading + or 0
function clean(v) {
  const s = String(v == null ? '' : v).trim().slice(0, 200);
  return /^[=+\-@0]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    SpreadsheetApp.openById(SHEET_ID).getSheets()[0].appendRow([
      new Date(), clean(p.name), clean(p.phone), clean(p.email),
      clean(p.attending), clean(p.plusOne), clean(p.plusOneName)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}
