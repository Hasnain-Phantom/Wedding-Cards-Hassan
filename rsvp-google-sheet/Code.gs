/**
 * RSVP receiver for the Valima invitation website.
 *
 * Paste this whole file into Extensions → Apps Script of your RSVP Google Sheet,
 * then Deploy → New deployment → Web app
 *   Execute as:      Me
 *   Who has access:  Anyone
 * and copy the Web app URL (ends in /exec).
 */

const SHEET_NAME = 'Notes';
const HEADERS = ['Received at', 'Name', 'Note / dua', 'Event'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    const name = clean(data.name, 80);
    if (name.length < 2) return json({ ok: false, error: 'Name is required' });

    const sheet = getSheet();
    sheet.appendRow([
      new Date(),
      name,
      clean(data.note, 400),
      clean(data.event, 40) || 'Valima',
    ]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the /exec URL in a browser to check the deployment works.
function doGet() {
  return json({ ok: true, message: 'RSVP endpoint is running' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Strip leading characters that would make Sheets treat text as a formula.
function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max).replace(/^[=+\-@]+/, '');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
