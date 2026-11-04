// Google Apps Script: receives enquiry form POSTs and appends them to the bound Sheet.
// Setup: open the Google Sheet > Extensions > Apps Script > paste this > Deploy > New deployment >
// type "Web app", Execute as "Me", Access "Anyone". Put the /exec URL in NEXT_PUBLIC_SHEET_URL.
// Needed when this script is NOT opened from the Sheet's Extensions menu: the long id in the Sheet URL
// (docs.google.com/spreadsheets/d/<THIS_PART>/edit).
const SHEET_ID = '';
const NOTIFY_EMAIL = ''; // optional: set to get an email per enquiry

function doPost(e) {
  const p = e.parameter;
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Time', 'Name', 'Phone', 'Email', 'State', 'Product Type', 'Product', 'Seller', 'Quantity', 'Message', 'Page']);
  }
  sheet.appendRow([new Date(), p.name, p.phone, p.email, p.state, p.productType, p.product, p.seller, p.quantity, p.message, p.page]);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New enquiry: ' + (p.product || 'General'),
      [p.name, p.phone, p.email, p.state, p.productType, p.product, p.seller, p.quantity, p.message, p.page].join('\n'));
  }
  return ContentService.createTextOutput('ok');
}
