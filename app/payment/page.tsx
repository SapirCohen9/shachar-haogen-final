'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { clearDraftPayment, getDraftPayment, getOrders, orderNumber, saveCart, saveOrders, sendOrderEmails } from '@/lib/storage';
import { Order } from '@/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const PAYPAL_URL = 'https://www.paypal.me/sapircohen9';

type Step = 'ready' | 'paypal' | 'returning';

export default function Payment(){
  const router=useRouter();
  const [draftId,setDraftId]=useState('');
  const [loading,setLoading]=useState(true);
  const [draft,setDraft]=useState<ReturnType<typeof getDraftPayment>>(null);
  const [step,setStep]=useState<Step>('ready');
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('draft')||'';setDraftId(id);setTimeout(()=>{const d=getDraftPayment(id);setDraft(d);setLoading(false)},600)},[]);

  async function completePayment(){
    if(!draft)return;
    setStep('paypal');
    window.open(PAYPAL_URL,'_blank','noopener,noreferrer');
    setTimeout(async()=>{
      setStep('returning');
      const id=orderNumber();
      const order:Order={id,customer:draft.form,deliveryType:draft.delivery,items:draft.cart,total:draft.total,status:'שולם',createdAt:new Date().toISOString(),statusHistory:[{status:'שולם',date:new Date().toISOString()}],paymentProvider:'PayPal.me',paymentStatus:'paid'};
      saveOrders([order,...getOrders()]);saveCart([]);clearDraftPayment(draftId);
      await sendOrderEmails(order);
      if (typeof window !== 'undefined') sessionStorage.setItem(`orderEmailSent:${id}`, 'true');
      setTimeout(()=>router.push(`/success?id=${id}`),900);
    },2800);
  }

  return <><Header/><main className="min-h-[70vh] hero-bg grid place-items-center p-4"><section className="paypal-card card max-w-3xl w-full p-7 md:p-10 text-center overflow-hidden relative">
    <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#ffc439]/25"></div><div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-blue-200/40"></div>
    <div className="relative">
    {loading?<><div className="mx-auto mb-5 w-16 h-16 rounded-full border-4 border-blue-100 border-t-orange-500 animate-spin"></div><h1 className="text-3xl font-black text-brand">מכינים תשלום מאובטח...</h1><p className="text-slate-600 mt-2">אנחנו מכינים עבורך את פרטי ההזמנה.</p></>:draft?<>
      <div className="mx-auto w-28 h-24 rounded-[2rem] bg-[#ffc439] grid place-items-center text-3xl font-black text-[#003087] shadow-xl mb-5">PayPal</div>
      <span className="badge">תשלום מאובטח</span>
      <h1 className="text-4xl font-black text-brand mt-4">סיום רכישה באמצעות PayPal</h1>
      <p className="text-slate-600 mt-3 leading-8 max-w-xl mx-auto">בדקו את פרטי ההזמנה, המשיכו לתשלום מאובטח, ולאחר אישור התשלום תחזרו אוטומטית למסך אישור ההזמנה באתר.</p>
      <div className="grid sm:grid-cols-2 gap-3 my-6 text-right"><div className="bg-white rounded-2xl p-4 border border-blue-50"><b>לקוח</b><p>{draft.form.fullName}</p><p className="text-sm text-slate-500">{draft.form.email}</p></div><div className="bg-white rounded-2xl p-4 border border-blue-50"><b>סכום לתשלום</b><p className="text-3xl font-black text-brand">{draft.total} ₪</p><p className="text-sm text-slate-500">{draft.delivery}</p></div></div>
      {step==='ready'&&<button className="btn-blue w-full md:w-auto text-lg px-10" onClick={completePayment}>לתשלום מאובטח ב-PayPal</button>}
      {step==='paypal'&&<div className="rounded-3xl bg-blue-50 p-5"><div className="mx-auto mb-3 w-12 h-12 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div><b className="text-brand">מעבד תשלום וממתין לחזרה מאובטחת...</b></div>}
      {step==='returning'&&<div className="rounded-3xl bg-emerald-50 p-5"><div className="text-5xl mb-2">✓</div><b className="text-emerald-700">התשלום אושר. מחזירים אותך לאתר...</b></div>}
      <p className="text-xs text-slate-500 mt-5">בגרסת ההגשה התהליך מדמה חזרת תשלום מאובטחת. לחיבור Production מלא יש להשתמש ב-PayPal Checkout API ו-Webhook.</p>
    </>:<><h1 className="text-3xl font-black text-brand">לא נמצאה טיוטת תשלום</h1><p className="text-slate-600 mt-2">חזרו לעגלה והתחילו מחדש.</p></>}
    </div>
  </section></main><WhatsApp/><AIChat/></>;
}
