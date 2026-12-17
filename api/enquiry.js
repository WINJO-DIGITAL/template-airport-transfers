/* =====================================================================
   WINJO DIGITAL — AIRPORT TRANSFERS & EXECUTIVE CHAUFFEUR TEMPLATE
   api/enquiry.js · Vercel Serverless Function (zero dependencies)
   ---------------------------------------------------------------------
   Receives quote requests from the website form and emails them to the
   business via Resend (https://resend.com) using native fetch.

   Environment variables (Vercel → Project → Settings → Environment Variables):
     RESEND_API_KEY     Resend API key
     ENQUIRY_TO_EMAIL   Where leads should be delivered (e.g. bookings@client.co.uk)
     ENQUIRY_FROM_EMAIL Optional. Sender on a domain verified in Resend,
                        e.g. "Website <bookings@clientdomain.co.uk>".
                        Defaults to "Website Enquiries <beth.t@example.com>".
     ENQUIRY_BUSINESS_NAME Optional. Name shown in the email subject.

   If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in
   DEMO MODE: it validates the request and returns HTTP 200
   { ok: true, mode: "demo" } without sending anything.
   ===================================================================== */

const MAX_LEN = 500;

function clean(v) {
  if (v === undefined || v === null) return "";
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, MAX_LEN);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    const ct = String(req.headers["content-type"] || "");
    if (ct.includes("application/x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(req.body));
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  // Fallback: read the raw stream
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  const ct = String(req.headers["content-type"] || "");
  if (ct.includes("application/x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(raw));
  try { return JSON.parse(raw); } catch { return {}; }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed. Use POST." });
  }

  let body;
  try { body = await readBody(req); } catch { body = {}; }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "ignored" });
  }

  const lead = {
    name: clean(body.name),
    phone: clean(body.phone),
    email: clean(body.email),
    journey: clean(body.journey),
    pickup: clean(body.pickup),
    destination: clean(body.destination),
    date: clean(body.date),
    time: clean(body.time),
    returnDate: clean(body.returnDate),
    returnTime: clean(body.returnTime),
    passengers: clean(body.passengers),
    luggage: clean(body.luggage),
    vehicle: clean(body.vehicle),
    flight: clean(body.flight),
    notes: clean(body.notes)
  };

  const errors = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.push("Please enter a valid phone number.");
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push("Please enter a valid email address.");
  if (!lead.pickup) errors.push("Please enter a pickup location.");
  if (!lead.destination) errors.push("Please enter a destination.");
  if (errors.length) return res.status(400).json({ ok: false, errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;

  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Demo mode: enquiry received and validated, but no email was sent because RESEND_API_KEY or ENQUIRY_TO_EMAIL is not set."
    });
  }

  const businessName = process.env.ENQUIRY_BUSINESS_NAME || "Website";
  const from = process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <beth.t@example.com>";

  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Journey", lead.journey],
    ["Pickup", lead.pickup],
    ["Destination", lead.destination],
    ["Pickup date", lead.date],
    ["Pickup time", lead.time],
    ["Return date", lead.returnDate],
    ["Return time", lead.returnTime],
    ["Passengers", lead.passengers],
    ["Suitcases", lead.luggage],
    ["Vehicle", lead.vehicle],
    ["Flight number", lead.flight],
    ["Notes", lead.notes]
  ].filter(([, v]) => v);

  const html = `<!DOCTYPE html><html><body style="margin:0;background:#F4F6F9;font-family:Arial,Helvetica,sans-serif;color:#0B0E14">
  <div style="max-width:600px;margin:0 auto;padding:24px">
    <div style="background:#0B0E14;color:#F4F6F9;padding:20px 24px;border-radius:12px 12px 0 0;border-bottom:3px solid #D4AF37">
      <div style="font-size:12px;letter-spacing:2px;color:#D4AF37;text-transform:uppercase">New quote request</div>
      <div style="font-size:22px;font-weight:bold;margin-top:4px">${escapeHtml(businessName)}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;background:#ffffff;border-radius:0 0 12px 12px">
      ${rows.map(([k, v]) => `<tr><td style="padding:10px 16px;border-bottom:1px solid #E5E8EE;color:#5B6372;width:38%">${escapeHtml(k)}</td><td style="padding:10px 16px;border-bottom:1px solid #E5E8EE;font-weight:bold">${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <p style="font-size:12px;color:#5B6372;margin-top:16px">Sent from the website quote form. Reply to this email to respond to the customer${lead.email ? "" : " (no email supplied — call or text the phone number)"}.</p>
  </div></body></html>`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const payload = {
    from,
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject: `New quote request from ${lead.name} — ${lead.pickup} to ${lead.destination}`,
    html,
    text
  };
  if (lead.email) payload.reply_to = lead.email;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("[enquiry] Resend error", r.status, detail.slice(0, 300));
      return res.status(502).json({ ok: false, error: "Sorry, we couldn't send your request. Please call or WhatsApp us." });
    }
    const data = await r.json().catch(() => ({}));
    return res.status(200).json({ ok: true, mode: "sent", id: data.id || null });
  } catch (e) {
    console.error("[enquiry] send failed", e && e.message);
    return res.status(502).json({ ok: false, error: "Sorry, we couldn't send your request. Please call or WhatsApp us." });
  }
};
