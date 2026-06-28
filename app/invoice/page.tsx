'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { useEffect, useState } from 'react';
import { Order } from '@/types';
import { getOrders } from '@/lib/storage';

export default function Invoice() {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => { const id = new URLSearchParams(window.location.search).get('id'); setOrder(getOrders().find((x) => x.id === id) || null); }, []);
  return <><Header /><main className="max-w-3xl mx-auto p-4 py-8"><div className="card p-8"><h1 className="text-3xl font-black text-brand">חשבונית / מסמך הזמנה</h1>{order ? <><div className="grid sm:grid-cols-2 gap-2 mt-4"><p>מספר הזמנה: {order.id}</p><p>תאריך: {new Date(order.createdAt).toLocaleDateString('he-IL')}</p><p>לקוח: {order.customer.fullName}</p><p>אימייל: {order.customer.email}</p><p>טלפון: {order.customer.phone}</p><p>כתובת: {order.customer.address}</p></div><h2 className="text-xl font-black mt-4">מוצרים</h2>{order.items.map((i) => <div className="flex justify-between border-b py-2" key={i.id}><span>{i.name} × {i.qty}</span><b>{i.price * i.qty} ₪</b></div>)}<div className="text-2xl font-black mt-4">סכום: {order.total} ₪</div><button className="btn mt-4 no-print" onClick={() => window.print()}>הפק / שמור PDF</button><p className="text-xs text-slate-500 mt-3 no-print">בבחירה “Save as PDF” בדפדפן מתקבל קובץ PDF. בגרסת production אפשר לחבר pdf-lib/jsPDF בצד שרת.</p></> : <p>לא נמצאה הזמנה.</p>}</div></main><WhatsApp /><AIChat /></>;
}
