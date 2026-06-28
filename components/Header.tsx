'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchTickerMessages, getCart, getTickerMessages } from '@/lib/storage';

export default function Header(){
  const [now,setNow]=useState<Date|null>(null);
  const [messages,setMessages]=useState<string[]>([]);
  const [cartCount,setCartCount]=useState(0);

  useEffect(()=>{
    const refresh=()=>{setMessages(getTickerMessages());setCartCount(getCart().reduce((s,i)=>s+i.qty,0));fetchTickerMessages().then(setMessages);};
    setNow(new Date());
    refresh();
    const t=setInterval(()=>setNow(new Date()),1000);
    const cartT=setInterval(()=>setCartCount(getCart().reduce((s,i)=>s+i.qty,0)),800);
    window.addEventListener('tickerMessagesUpdated', refresh);
    window.addEventListener('storage', refresh);
    return()=>{clearInterval(t);clearInterval(cartT);window.removeEventListener('tickerMessagesUpdated', refresh);window.removeEventListener('storage', refresh)};
  },[]);

  const day=now?.toLocaleDateString('he-IL',{weekday:'long'})||'';
  const ticker = messages.length ? messages.join('  |  ') : 'שחר העוגן — צבעים, בנייה ושיפוץ';
  return <>
    <div className="ticker-wrap overflow-hidden bg-gradient-to-l from-orange-500 via-[#ff7f50] to-orange-500 text-white py-2.5 font-black text-sm shadow-lg">
      <div className="ticker">🎉 {ticker}</div>
    </div>
    <header className="sticky top-0 z-30 bg-[#071a35]/95 backdrop-blur-xl border-b border-white/10 text-white shadow-2xl shadow-blue-950/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-xl shadow-orange-900/25 text-2xl transition group-hover:scale-105">⚓</span>
          <span><span className="block text-2xl md:text-3xl font-black tracking-tight">שחר העוגן</span><span className="text-xs text-blue-100">חומרי בנייה • צבעים • כלים</span></span>
        </Link>
        <nav className="flex flex-wrap gap-2 text-sm font-extrabold">
          <Link className="nav-link" href="/">ראשי</Link>
          <Link className="nav-link" href="/#catalog">קטלוג</Link>
          <Link className="nav-link relative" href="/cart">עגלה {cartCount>0&&<span className="absolute -top-2 -left-2 bg-orange-500 text-white text-[10px] rounded-full w-5 h-5 grid place-items-center">{cartCount}</span>}</Link>
          <Link className="nav-link" href="/track">מעקב</Link>
          <Link className="nav-link" href="/admin">מנהלים</Link>
        </nav>
        <div className="rounded-2xl bg-white/8 border border-white/10 px-3 py-2 text-xs md:text-sm text-blue-100 min-w-56 md:text-left">{now?`${day} | ${now.toLocaleDateString('he-IL')} | ${now.toLocaleTimeString('he-IL')}`:'טוען תאריך ושעה...'}</div>
      </div>
    </header>
  </>;
}
