'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { getOrders, sendOrderEmails } from '@/lib/storage';
import { Order } from '@/types';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Success(){
  const [order,setOrder]=useState<Order|null>(null);
  useEffect(()=>{
    const id=new URLSearchParams(window.location.search).get('id');
    const found=getOrders().find((x)=>x.id===id)||null;
    setOrder(found);
    if(found && typeof window !== 'undefined' && sessionStorage.getItem(`orderEmailSent:${found.id}`)!=='true'){
      sendOrderEmails(found).then(()=>sessionStorage.setItem(`orderEmailSent:${found.id}`,'true'));
    }
  },[]);
  return <><Header/><main className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-white to-orange-50 grid place-items-center p-4"><section className="card max-w-3xl w-full p-8 text-center overflow-hidden relative"><div className="absolute -top-20 -left-20 w-44 h-44 rounded-full bg-orange-100"></div><div className="absolute -bottom-20 -right-20 w-44 h-44 rounded-full bg-blue-100"></div><div className="relative"><div className="mx-auto w-24 h-24 rounded-full bg-green-500 text-white grid place-items-center text-5xl shadow-xl mb-6">✓</div>{order?<><span className="badge bg-emerald-50 text-emerald-700 border-emerald-100">התשלום אושר בהצלחה</span><h1 className="text-4xl font-black text-brand mt-4">הזמנתך מספר {order.id} התקבלה בהצלחה</h1><p className="text-slate-600 mt-3 text-lg">התשלום אושר בהצלחה. ההזמנה נוצרה במערכת ונשלחה חשבונית/אישור הזמנה לכתובת המייל שלך.</p><div className="grid sm:grid-cols-3 gap-3 my-7 text-right"><div className="bg-slate-50 rounded-2xl p-4"><b>סטטוס</b><p>{order.status}</p></div><div className="bg-slate-50 rounded-2xl p-4"><b>סכום</b><p>{order.total} ₪</p></div><div className="bg-slate-50 rounded-2xl p-4"><b>אספקה</b><p>{order.deliveryType}</p></div></div><div className="flex flex-wrap justify-center gap-3"><Link href={`/track?id=${order.id}`} className="btn">מעקב הזמנה</Link><Link href={`/invoice?id=${order.id}`} className="btn-blue">צפייה בחשבונית</Link><Link href="/" className="btn-secondary">חזרה לאתר</Link></div></>:<><h1 className="text-4xl font-black text-brand">ההזמנה נקלטה</h1><p className="text-slate-600 mt-3">לא נמצא מספר הזמנה להצגה.</p></>}</div></section></main><WhatsApp/><AIChat/></>;
}
