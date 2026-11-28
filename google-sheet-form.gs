/* ================================================================
   যোগাযোগ ফর্মের তথ্য Google Sheet এ জমা রাখার কোড (ঐচ্ছিক)
   ================================================================
   নিয়ম (একবারই করতে হবে):
   ১. sheets.google.com এ নতুন একটা Sheet খুলুন (নাম দিন: "ভর্তির আবেদন")
   ২. উপরের মেনু থেকে Extensions → Apps Script চাপুন
   ৩. সেখানে যা লেখা আছে মুছে এই পুরো ফাইলের লেখা কপি করে পেস্ট করুন, তারপর Save (💾) চাপুন
   ৪. ডানে উপরে Deploy → New deployment চাপুন
      - Select type: Web app
      - Execute as: Me
      - Who has access: Anyone
      - Deploy চাপুন (Google অনুমতি চাইলে Allow দিন)
   ৫. যে "Web app URL" আসবে সেটা কপি করুন
   ৬. content.js ফাইলে contactPage → form → googleSheetUrl: "" এর ভেতরে লিংকটা বসান
   এরপর ওয়েবসাইটের ফর্ম থেকে আসা প্রতিটি আবেদন Sheet এ নতুন সারি হিসেবে জমা হবে।
   ================================================================ */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['সময়', 'অভিভাবকের নাম', 'মোবাইল', 'ইমেইল', 'বিভাগ', 'বার্তা']);
  }
  var p = e.parameter || {};
  sheet.appendRow([p.time || new Date(), p.name || '', "'" + (p.phone || ''), p.email || '', p.department || '', p.message || '']);
  return ContentService.createTextOutput('OK');
}
