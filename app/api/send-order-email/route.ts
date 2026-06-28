import { NextResponse } from 'next/server';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const MANAGER_EMAIL = process.env.MANAGER_EMAIL || 'cohensapir1@gmail.com';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Shachar Haogen <onboarding@resend.dev>';

type Payload = {
  orderId: string;
  customer: { fullName: string; email: string; phone: string; address: string };
  deliveryType: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  createdAt: string;
};

function money(value: number) {
  return `${value} ₪`;
}

function rows(p: Payload) {
  return p.items.map((i) => `<tr>
    <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:700">${i.name}</td>
    <td style="padding:12px;border-bottom:1px solid #e5e7eb;text-align:center">${i.qty}</td>
    <td style="padding:12px;border-bottom:1px solid #e5e7eb;text-align:center">${money(i.price)}</td>
    <td style="padding:12px;border-bottom:1px solid #e5e7eb;text-align:center">${money(i.price * i.qty)}</td>
  </tr>`).join('');
}

function orderHtml(p: Payload, origin: string, manager = false) {
  const invoiceUrl = `${origin}/invoice?id=${encodeURIComponent(p.orderId)}`;
  const trackUrl = `${origin}/track?id=${encodeURIComponent(p.orderId)}`;
  return `<div dir="rtl" style="font-family:Arial,sans-serif;background:#f6f9ff;padding:24px;color:#0f172a;line-height:1.75">
    <div style="max-width:760px;margin:auto;background:#ffffff;border:1px solid #dbeafe;border-radius:28px;overflow:hidden">
      <div style="background:#07356b;color:white;padding:28px;text-align:right">
        <h1 style="margin:0;font-size:28px">${manager ? 'התקבלה הזמנה חדשה באתר' : 'התשלום אושר והזמנתך התקבלה בהצלחה'}</h1>
        <p style="margin:8px 0 0;color:#bfdbfe">שחר העוגן · חומרי בנייה, צבעים וכלים</p>
      </div>
      <div style="padding:28px">
        <p style="font-size:18px;margin-top:0">${manager ? 'פרטי ההזמנה החדשה:' : `שלום ${p.customer.fullName}, תודה על הרכישה.`}</p>
        <div style="background:#eef7ff;border-radius:20px;padding:18px;margin:18px 0">
          <p><b>מספר הזמנה:</b> ${p.orderId}</p>
          <p><b>סטטוס:</b> שולם</p>
          <p><b>תאריך:</b> ${new Date(p.createdAt).toLocaleString('he-IL')}</p>
          <p><b>סוג אספקה:</b> ${p.deliveryType}</p>
          <p><b>שם לקוח:</b> ${p.customer.fullName}</p>
          <p><b>טלפון:</b> ${p.customer.phone}</p>
          <p><b>אימייל:</b> ${p.customer.email}</p>
          <p><b>כתובת:</b> ${p.customer.address}</p>
        </div>
        <h2 style="color:#07356b">פירוט מוצרים</h2>
        <table style="border-collapse:collapse;width:100%;background:white;border:1px solid #e5e7eb;border-radius:18px;overflow:hidden">
          <thead><tr style="background:#ffedd5;color:#7c2d12"><th style="padding:12px;text-align:right">מוצר</th><th style="padding:12px">כמות</th><th style="padding:12px">מחיר יחידה</th><th style="padding:12px">סה״כ</th></tr></thead>
          <tbody>${rows(p)}</tbody>
        </table>
        <h2 style="color:#ff6b35;font-size:26px">סכום כולל: ${money(p.total)}</h2>
        ${!manager ? `<p>חשבונית/מסמך הזמנה זמינים לצפייה בקישור הבא:</p><p><a href="${invoiceUrl}" style="display:inline-block;background:#0b63ce;color:white;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700">צפייה בחשבונית</a> <a href="${trackUrl}" style="display:inline-block;background:#ff6b35;color:white;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700">מעקב הזמנה</a></p>` : `<p><a href="${invoiceUrl}" style="color:#0b63ce;font-weight:700">צפייה בחשבונית</a></p>`}
        <p style="color:#64748b;font-size:13px;margin-top:28px">מייל זה נשלח אוטומטית מאתר שחר העוגן לאחר אישור תשלום.</p>
      </div>
    </div>
  </div>`;
}

async function sendEmail(to: string, subject: string, html: string) {
  if (!RESEND_API_KEY) return { skipped: true, reason: 'missing_resend_api_key' };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM_EMAIL, to, subject, html }),
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText);
  }
  return res.json();
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as Payload;
    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://shachar-haogen.vercel.app';
    const customerResult = await sendEmail(payload.customer.email, `אישור הזמנה וחשבונית ${payload.orderId} - שחר העוגן`, orderHtml(payload, origin));
    const managerResult = await sendEmail(MANAGER_EMAIL, `הזמנה חדשה ${payload.orderId} - שחר העוגן`, orderHtml(payload, origin, true));
    return NextResponse.json({ ok: true, emailMode: RESEND_API_KEY ? 'resend' : 'demo-no-key', customerResult, managerResult });
  } catch (error) {
    console.error('send-order-email failed:', error);
    return NextResponse.json({ ok: false, error: 'failed_to_send_email', details: error instanceof Error ? error.message : 'unknown_error' }, { status: 500 });
  }
}
