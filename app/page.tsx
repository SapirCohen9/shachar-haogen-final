'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import PaintCalculator from '@/components/PaintCalculator';
import Reviews from '@/components/Reviews';
import ProductImage from '@/components/ProductImage';
import Toast from '@/components/Toast';
import { products } from '@/lib/products';
import { getCart, saveCart } from '@/lib/storage';
import { Product } from '@/types';
import Link from 'next/link';
import { useState } from 'react';

export default function Home(){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('הכל');
  const [toastProduct,setToastProduct]=useState<Product|null>(null);
  const [toastTimer,setToastTimer]=useState<ReturnType<typeof setTimeout>|null>(null);
  const categories=['הכל',...Array.from(new Set(products.map((p)=>p.category)))];
  const filtered=products.filter((p)=>(category==='הכל'||p.category===category)&&(!query||`${p.name} ${p.description} ${p.category} ${p.color||''} ${p.volume||''}`.includes(query)));
  function add(product:Product){
    const cart=getCart();
    const exists=cart.find((x)=>x.id===product.id);
    const next=exists?cart.map((x)=>x.id===product.id?{...x,qty:x.qty+1}:x):[...cart,{...product,qty:1}];
    saveCart(next);
    setToastProduct(product);
    if(toastTimer)clearTimeout(toastTimer);
    setToastTimer(setTimeout(()=>setToastProduct(null),3000));
  }
  function undoLast(){
    if(!toastProduct)return;
    const cart=getCart();
    const current=cart.find((x)=>x.id===toastProduct.id);
    const next=!current?cart:current.qty>1?cart.map((x)=>x.id===toastProduct.id?{...x,qty:x.qty-1}:x):cart.filter((x)=>x.id!==toastProduct.id);
    saveCart(next);
    setToastProduct(null);
  }
  return <><Header/><main>
    <section className="hero-bg text-white overflow-hidden relative">
      <div className="absolute inset-0 premium-grid opacity-30" />
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 grid lg:grid-cols-2 gap-10 items-center relative">
        <div>
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 font-black">⚓ חנות צבעים ומוצרי טמבור</span>
          <h1 className="text-5xl md:text-7xl font-black mt-5 leading-tight tracking-tight">הכל לבנייה ושיפוץ במקום אחד</h1>
          <p className="text-xl text-blue-100 mt-5 max-w-2xl leading-9">קטלוג מוצרים מקצועי, סל קניות נוח, מעבר לתשלום PayPal, מעקב הזמנה, חשבוניות ובוט חכם שמסייע בבחירת מוצרים והוספה לסל.</p>
          <div className="flex flex-wrap gap-3 mt-8"><Link href="#catalog" className="btn text-lg">לקטלוג המוצרים</Link><Link href="/cart" className="btn-secondary bg-white/10 text-white border-white/20 text-lg">לעגלה</Link><Link href="/track" className="btn-secondary bg-white/10 text-white border-white/20">מעקב הזמנה</Link></div>
        </div>
        <div className="glass rounded-[2rem] p-6 md:p-8 text-slate-900 shadow-2xl">
          <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50 p-7">
            <p className="badge">חנות מקצועית לבית ולעסק</p>
            <h2 className="text-3xl font-black text-brand mt-3">שירות מהיר, מקצועי ונוח</h2>
            <p className="text-slate-600 mt-2 leading-8">בחרו מוצרים, קבלו סיוע חכם מהבוט, עברו לתשלום וקבלו אישור הזמנה מסודר.</p>
            <div className="mt-5 flex flex-wrap gap-2"><span className="badge">PayPal</span><span className="badge">AI</span><span className="badge">PDF</span><span className="badge">RTL</span></div>
          </div>
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10"><div className="grid md:grid-cols-3 gap-4"><div className="card p-5"><b className="text-brand text-xl">ייעוץ והתאמת מוצר</b><p className="text-slate-500 mt-1">הבוט מסייע במציאת צבעים וכלי עבודה.</p></div><div className="card p-5"><b className="text-brand text-xl">תהליך הזמנה מלא</b><p className="text-slate-500 mt-1">סל, קופה, PayPal ואישור הזמנה.</p></div><div className="card p-5"><b className="text-brand text-xl">ניהול מנהלים</b><p className="text-slate-500 mt-1">סטטוסים, חשבוניות והודעות רצות.</p></div></div></section>
    <section id="catalog" className="max-w-7xl mx-auto p-4 py-14"><div className="card p-5 md:p-7"><div className="flex flex-wrap gap-3 justify-between items-center mb-7"><div><span className="badge">🛍️ קטלוג מוצרים</span><h2 className="text-3xl md:text-5xl font-black text-brand mt-3">בחרו מוצרים לעגלה</h2><p className="text-slate-500 mt-2">מוצרים לדוגמה מתוך עולם הצבע, השיפוץ וכלי העבודה.</p></div><div className="flex flex-wrap gap-2"><input className="input w-64" placeholder="חיפוש מוצר..." value={query} onChange={(e)=>setQuery(e.target.value)}/><select className="input w-44" value={category} onChange={(e)=>setCategory(e.target.value)}>{categories.map((c)=><option key={c}>{c}</option>)}</select></div></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{filtered.map((p)=><article className="product-card rounded-3xl p-5 bg-white overflow-hidden relative group" key={p.id}>{p.recommended&&<span className="absolute top-4 left-4 badge bg-orange-50 text-orange-600 border-orange-100 z-10">מומלץ</span>}<ProductImage product={p} className="h-40 rounded-3xl mb-4 shadow-inner" /><p className="text-xs font-black text-orange-500 mb-1">{p.category}{p.volume?` · ${p.volume}`:''}</p><h3 className="font-black text-xl text-brand min-h-14">{p.name}</h3><p className="text-sm text-slate-600 min-h-14 mt-1 leading-6">{p.description}</p><div className="flex justify-between items-center mt-5"><b className="text-2xl">{p.price} ₪</b><button className="btn" onClick={()=>add(p)}>הוסף לסל</button></div></article>)}</div></div></section>
    <section className="max-w-7xl mx-auto px-4 pb-12"><PaintCalculator/></section><section className="bg-slate-50 py-12"><div className="max-w-7xl mx-auto px-4"><Reviews/></div></section>
  </main><Toast product={toastProduct} onUndo={undoLast} onClose={()=>setToastProduct(null)}/><WhatsApp/><AIChat/></>;
}
