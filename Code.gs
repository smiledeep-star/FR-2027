/**
 * E-Cell FR Recruitment: registration endpoint.
 * Receives form submissions from the website and writes them into THIS Google Sheet.
 * Setup steps: see SETUP_GOOGLE_SHEETS.md (in the project root).
 */

const SHEET_NAME = 'Registrations';
const HEADERS = ['Timestamp', 'Name', 'Email', 'WhatsApp', 'Branch', 'Section', 'Scholar Number', 'Why FR', 'Past Experience'];
const NOTIFY_EMAIL = ''; // optional: put an email here to get a mail for every new registration

/** Run this ONCE from the editor (Run > setup) to create the sheet tab + headers and approve permissions. */
function setup() {
  const sheet = getSheet_();
  SpreadsheetApp.getActiveSpreadsheet().toast('Ready: sheet "' + sheet.getName() + '" is set up.');
}

/** Opening the /exec URL in a browser should show {"status":"ok"}. It never returns any registration data. */
function doGet() {
  return json_({ status: 'ok', message: 'FR registration endpoint is live' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // avoids two simultaneous submissions overwriting each other
    const p = (e && e.parameter) || {};

if (p.website) {
  return json_({
    status: 'error',
    message: 'Spam submission blocked.'
  });
}
    if (p.action !== 'submit_form') return json_({ status: 'error', message: 'Invalid request.' });

    const name = clean_(p.name, 100);
    const email = clean_(p.email, 150).toLowerCase();
    const whatsapp = clean_(p.whatsapp, 10);
    const branch = clean_(p.branch, 100);
    const section = clean_(p.section, 40);
    const scholar = clean_(p.scholar_number, 30);
    const why = clean_(p.why, 2000);
    const experience = clean_(p.experience, 2000);

    if (!name || !email || !branch || !section || !scholar || !why) {
      return json_({ status: 'error', message: 'Please fill in all required fields.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ status: 'error', message: 'Invalid email address.' });
    }
    if (!/^\d{10}$/.test(whatsapp)) {
      return json_({ status: 'error', message: 'WhatsApp number must be exactly 10 digits.' });
    }

    const sheet = getSheet_();

    // one registration per email / scholar number
    const last = sheet.getLastRow();
    if (last > 1) {
      const rows = sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][2]).toLowerCase() === email) {
          return json_({ status: 'error', message: 'This email is already registered.' });
        }
        if (String(rows[i][6]) === scholar) {
          return json_({ status: 'error', message: 'This scholar number is already registered.' });
        }
      }
    }

    sheet.appendRow([new Date(), name, email, whatsapp, branch, section, scholar, why, experience]);

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail(NOTIFY_EMAIL, 'New FR registration: ' + name, name + ' (' + email + ') just registered.');
      } catch (err) { /* never fail a registration because of a mail error */ }
    }

    return json_({ status: 'success' });
  } catch (err) {
    return json_({ status: 'error', message: 'Server busy, please try again.' });
  } finally {
    try { lock.releaseLock(); } catch (err) { /* ignore */ }
  }
}

/* ---------------- helpers ---------------- */

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    // plain-text columns: keeps leading zeros, and stops anyone's input from being run as a formula
    sheet.getRange(2, 2, sheet.getMaxRows() - 1, HEADERS.length - 1).setNumberFormat('@');
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('dd-mmm-yyyy hh:mm:ss');
  }
  return sheet;
}

function clean_(v, max) {
  return String(v === undefined || v === null ? '' : v).trim().slice(0, max);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
