'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { useEffect, useState } from 'react';
import { Order } from '@/types';
import { getOrders } from '@/lib/storage';
import Link from 'next/link';

const statuses = ['שולם', 'בטיפול', 'יצא למשלוח', 'הושלם', 'בוטל'];
export default function Track() {
  const [id, setId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => { const param = new URLSearchParams(window.location.search).get('id') || ''; setId(param); if (param) setOrder(getOrders().find((o) => o.id === param) || null); }, []);
  function search() { setOrder(getOrders().find((o) => o.id === id.trim()) || null); }
  return <><Header /><main className="max-w-4xl mx-auto p-4 py-8"><h1 className="text-3xl font-black text-brand mb-4">מעקב הזמנה</h1><div className="card p-6"><div className="flex gap-2 mb-6"><input className="input" placeholder="מספר הזמנה" value={id} onChange={(e) => setId(e.target.value)} /><button className="btn" onClick={search}>חפש</button></div>{order ? <div><h2 className="text-2xl font-black">הזמנה #{order.id}</h2><p>לקוח: {order.customer.fullName}</p><p>סטטוס נוכחי: <b className="text-brand">{order.status}</b></p><div className="grid sm:grid-cols-5 gap-2 my-5">{statuses.map((s) => <div key={s} className={`rounded-xl p-3 text-center border ${s === order.status ? 'bg-brand text-white' : 'bg-blue-50'}`}>{s}</div>)}</div><h3 className="font-black mb-2">מוצרים</h3>{order.items.map((i) => <div className="flex justify-between border-b py-2" key={i.id}><span>{i.name} × {i.qty}</span><b>{i.price * i.qty} ₪</b></div>)}<p className="text-xl font-black mt-4">סה״כ: {order.total} ₪</p>{['שולם','הושלם'].includes(order.status) && <Link className="btn mt-4" href={`/invoice?id=${order.id}`}>צפייה בחשבונית</Link>}</div> : <p>לא נמצאה הזמנה. בדקו את המספר שהוזן.</p>}</div></main><WhatsApp /><AIChat /></>;
}
