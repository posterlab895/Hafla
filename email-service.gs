/**
 * Hafla — Ticket email service (Google Apps Script)
 * Sends the booking confirmation email with the QR code embedded inline.
 *
 * HOW TO DEPLOY (one time, ~2 minutes):
 *   1. Go to https://script.google.com -> New project
 *   2. Delete the default code and paste this whole file.
 *   3. Save, name it e.g. "Hafla Email Service".
 *   4. Run the function `testSetup()` once and allow the permissions
 *      (it will ask to access your Gmail — that's how the email gets sent).
 *   5. Deploy -> New deployment -> type "Web app":
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Click Deploy, then copy the "Web app" URL (ends with /exec).
 *   6. Paste that URL into app.js as EMAIL_SERVICE_URL.
 *
 * Cost: free. Limit: ~100 recipients/day via Gmail.
 */

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) {
      return json({ ok: false, error: "invalid email" });
    }
    if (!d.qrPng) {
      return json({ ok: false, error: "missing qr" });
    }

    const bytes = Utilities.base64Decode(d.qrPng);
    const blob = Utilities.newBlob(bytes, "image/png", "hafla-" + d.ref + ".png");

    const subject = "🎫 " + esc(d.brand) + " — " + esc(d.ref);
    const html = buildHtml(d);

    GmailApp.sendEmail(d.email, subject, "", {
      htmlBody: html,
      inlineImages: { qr: blob }
    });

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function buildHtml(d) {
  return (
    "<div style='font-family:Arial,sans-serif;max-width:520px;margin:auto;background:#f7f4ee;padding:24px;border-radius:16px;border:2px solid #333a4d'>" +
    "<h2 style='color:#ff7a59;margin:0 0 4px'>🎫 " + esc(d.brand) + "</h2>" +
    "<p style='margin:0 0 16px;color:#333a4d'><strong>" + esc(d.ref) + "</strong></p>" +
    "<table style='width:100%;font-size:14px;color:#333a4d'>" +
    row("Name", d.name) +
    row("Phone", d.phone) +
    row("Email", d.email) +
    row("Date", d.dateText) +
    row("Payment", d.payment) +
    row("Total", d.totalText) +
    "</table>" +
    "<div style='margin:18px auto 6px;text-align:center;background:#fff;padding:14px;border:2px dashed #333a4d;border-radius:12px'>" +
    "<p style='margin:0 0 8px;font-weight:bold;color:#333a4d'>Scan this code at the entrance</p>" +
    "<img src='cid:qr' width='220' height='220' alt='QR'>" +
    "</div>" +
    "<p style='text-align:center;color:#7c8396;font-size:12px'>" + esc(d.itemsText) + "</p>" +
    "</div>"
  );
}

function row(label, value) {
  return "<tr><td style='padding:5px 0;color:#7c8396'>" + esc(label) + "</td>" +
    "<td style='padding:5px 0;font-weight:bold;text-align:left' dir='ltr'>" + esc(value) + "</td></tr>";
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function testSetup() {
  const out = doPost({
    postData: { contents: JSON.stringify({
      email: Session.getActiveUser().getEmail() || "you@example.com",
      ref: "TK-TEST",
      brand: "حفلة Hafla",
      name: "Test",
      phone: "01000000000",
      dateText: "TEST",
      payment: "TEST",
      totalText: "0",
      itemsText: "Test ticket",
      qrPng: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
    })}
  });
  Logger.log(out.getContent());
}
