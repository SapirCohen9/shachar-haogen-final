import { NextResponse } from 'next/server';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Shachar Haogen <onboarding@resend.dev>';

type Payload = {
  orderId: string;
  status: string;
  statusMessage: string;
  customer: { fullName: string; email: string; phone: string; address: string };
  deliveryType: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  createdAt: string;
};

function html(p: Payload) {
  const rows = p.items.map((i) => `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.name}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.qty}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb">${i.price} ₪</td></tr>`).join('');
  return `<div dir="rtl" style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.75;background:#f6f9ff;padding:24px">
    <div style="max-width:680px;margin:auto;background:white;border-radius:24px;padding:28px;border:1px solid #dbeafe">
      <h1 style="color:#07356b;margin:0 0 12px">עדכון סטטוס הזמנה</h1>
      <p>שלום ${p.customer.fullName},</p>
      <p style="font-size:18px"><b>הזמנתך מספר ${p.orderId} עודכנה לסטטוס:</b> <span style="color:#ff6b35;font-weight:700">${p.status}</span></p>
      <p>${p.statusMessage}</p>
      <table style="border-collapse:collapse;width:100%;margin-top:16px"><thead><tr style="background:#eef7ff"><th style="padding:8px;text-align:right">מוצר</th><th style="padding:8px;text-align:right">כמות</th><th style="padding:8px;text-align:right">מחיר</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="margin-top:16px"><b>סוג אספקה:</b> ${p.deliveryType}</p>
      <p><b>סה״כ:</b> ${p.total} ₪</p>
      <p style="color:#64748b;font-size:13px">צוות שחר העוגן</p>
    </div>
  </div>`;
}

async function sendEmail(to: string, subject: string, body: string) {
  if (!RESEND_API_KEY) return { skipped: true };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM_EMAIL, to, subject, html: body }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as Payload;
    await sendEmail(payload.customer.email, `עדכון הזמנה ${payload.orderId} - ${payload.status}`, html(payload));
    return NextResponse.json({ ok: true, emailMode: RESEND_API_KEY ? 'resend' : 'demo-no-key' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: 'failed_to_send_status_email' }, { status: 500 });
  }
}
