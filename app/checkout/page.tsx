'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import AddressAutocomplete from '@/components/AddressAutocomplete';
import { useEffect,useState } from 'react';
import { CartItem } from '@/types';
import { recommendedProducts } from '@/lib/products';
import ProductImage from '@/components/ProductImage';
import { getCart, saveCart, saveDraftPayment } from '@/lib/storage';
import { useRouter } from 'next/navigation';

export default function Checkout(){
  const router=useRouter();
  const [cart,setCart]=useState<CartItem[]>([]);
  const [delivery,setDelivery]=useState<'איסוף עצמי מהחנות'|'משלוח'>('איסוף עצמי מהחנות');
  const [form,setForm]=useState({fullName:'',email:'',phone:'',address:''});
  const [loading,setLoading]=useState(false);
  useEffect(()=>setCart(getCart()),[]);
  function add(p:any){const item=cart.find((x)=>x.id===p.id);const next=item?cart.map((x)=>x.id===p.id?{...x,qty:x.qty+1}:x):[...cart,{...p,qty:1}];setCart(next);saveCart(next)}
  function submit(){
    if(!cart.length)return alert('לא ניתן לבצע הזמנה עם סל ריק');
    if(!form.fullName.trim()||!form.email.trim()||!form.phone.trim()||!form.address.trim())return alert('יש למלא שם מלא, אימייל, טלפון וכתובת');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))return alert('כתובת האימייל אינה תקינה');
    setLoading(true);
    const draftId=crypto.randomUUID();
    saveDraftPayment({draftId,form,delivery,cart,total:cart.reduce((s,i)=>s+i.price*i.qty,0),createdAt:new Date().toISOString()});
    setTimeout(()=>router.push(`/payment?draft=${draftId}`),900);
  }
  return <><Header/><main className="max-w-7xl mx-auto p-4 py-10"><div className="mb-7"><span className="badge">Checkout</span><h1 className="text-4xl font-black text-brand mt-2">תשלום וביצוע הזמנה</h1><p className="text-slate-600 mt-2">הזינו פרטים, בחרו שיטת אספקה והמשיכו לתשלום PayPal.</p></div><div className="grid lg:grid-cols-3 gap-6"><section className="lg:col-span-2 space-y-6"><div className="card p-6"><h2 className="text-2xl font-black text-brand mb-4">מוצרים מומלצים לפני תשלום</h2><div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">{recommendedProducts.map((p)=><button className="product-card bg-gradient-to-br from-white to-blue-50 p-4 rounded-2xl text-right" key={p.id} onClick={()=>add(p)}><ProductImage product={p} className="h-24 rounded-2xl mb-3" /><b>{p.name}</b><p className="text-sm text-slate-500">{p.price} ₪ · הוסף</p></button>)}</div></div><div className="card p-6"><h2 className="text-2xl font-black text-brand mb-4">פרטי לקוח</h2><div className="grid md:grid-cols-2 gap-3"><input className="input" placeholder="שם מלא" value={form.fullName} onChange={(e)=>setForm({...form,fullName:e.target.value})}/><input className="input" placeholder="אימייל" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/><input className="input" placeholder="טלפון" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})}/><input className="input" placeholder="כתובת" value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})}/></div><div className="my-5 grid sm:grid-cols-2 gap-3"><label className={`rounded-2xl border p-4 cursor-pointer ${delivery==='איסוף עצמי מהחנות'?'border-orange-400 bg-orange-50':'border-blue-100'}`}><input type="radio" checked={delivery==='איסוף עצמי מהחנות'} onChange={()=>setDelivery('איסוף עצמי מהחנות')}/> איסוף עצמי מהחנות</label><label className={`rounded-2xl border p-4 cursor-pointer ${delivery==='משלוח'?'border-orange-400 bg-orange-50':'border-blue-100'}`}><input type="radio" checked={delivery==='משלוח'} onChange={()=>setDelivery('משלוח')}/> משלוח</label></div>{delivery==='משלוח'&&<div className="bg-blue-50 rounded-2xl p-4 mb-4"><b>כתובת משלוח חכמה</b><AddressAutocomplete value={form.address} onChange={(address)=>setForm({...form,address})}/></div>}<button className="btn w-full md:w-auto" onClick={submit} disabled={loading}>{loading?'מעביר לתשלום מאובטח...':'המשך לתשלום PayPal'}</button></div></section><aside className="card p-6 h-fit sticky top-28"><h2 className="text-2xl font-black text-brand mb-4">סיכום הזמנה</h2>{cart.map((i)=><div className="flex justify-between border-b border-blue-50 py-3" key={i.id}><span>{i.name} × {i.qty}</span><b>{i.price*i.qty} ₪</b></div>)}{!cart.length&&<p>אין מוצרים בסל.</p>}<div className="text-3xl font-black mt-5">סה״כ: {cart.reduce((s,i)=>s+i.price*i.qty,0)} ₪</div><p className="text-xs text-slate-500 mt-3">לאחר לחיצה תועברו למסך PayPal, ולאחר אישור תחזרו לאתר למסך אישור הזמנה.</p></aside></div></main><WhatsApp/><AIChat/></>;
}
