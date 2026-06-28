'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { useEffect, useMemo, useState } from 'react';
import { Order, OrderStatus } from '@/types';
import { DEFAULT_TICKER_MESSAGES, fetchTickerMessages, getActivityLogs, getOrders, getTickerMessages, saveActivityLog, saveOrders, saveTickerMessages, sendStatusEmail } from '@/lib/storage';
import Link from 'next/link';

const statuses: OrderStatus[] = ['ממתין לתשלום', 'שולם', 'הוזמן', 'בטיפול', 'יצא למשלוח', 'הושלם', 'בוטל'];
const statusMessages: Record<OrderStatus, string> = {
  'ממתין לתשלום': 'הזמנתך נוצרה וממתינה לתשלום.',
  'שולם': 'התשלום עבור הזמנתך אושר בהצלחה וההזמנה הועברה לטיפול החנות.',
  'הוזמן': 'הזמנתך התקבלה בהצלחה במערכת שחר העוגן.',
  'בטיפול': 'הזמנתך בטיפול צוות החנות. אנו מכינים עבורך את הפריטים שהוזמנו.',
  'יצא למשלוח': 'הזמנתך יצאה למשלוח ותגיע אליך בהתאם לפרטי האספקה שנמסרו.',
  'הושלם': 'הזמנתך הושלמה בהצלחה. תודה שבחרת שחר העוגן.',
  'בוטל': 'הזמנתך בוטלה. לפרטים נוספים ניתן לפנות אלינו ב-WhatsApp.',
};
const statusStyle: Record<OrderStatus,string>={
  'ממתין לתשלום':'bg-slate-50 text-slate-700 border-slate-200',
  'שולם':'bg-emerald-50 text-emerald-700 border-emerald-100',
  'הוזמן':'bg-blue-50 text-blue-700 border-blue-100',
  'בטיפול':'bg-amber-50 text-amber-700 border-amber-100',
  'יצא למשלוח':'bg-purple-50 text-purple-700 border-purple-100',
  'הושלם':'bg-green-50 text-green-700 border-green-100',
  'בוטל':'bg-red-50 text-red-700 border-red-100',
};

function dateKey(d: Date){return d.toISOString().slice(0,10)}
function nis(n:number){return `${Math.round(n).toLocaleString('he-IL')} ₪`}

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [tickerText,setTickerText]=useState('');
  const [saved,setSaved]=useState(false);
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState<OrderStatus|'הכל'>('הכל');
  const [busy,setBusy]=useState<string|null>(null);
  const [mailNotice,setMailNotice]=useState<string>('');
  const [logs,setLogs]=useState(getActivityLogs());

  useEffect(() => {
    setOrders(getOrders());
    setLogs(getActivityLogs());
    setTickerText(getTickerMessages().join('\n'));
    fetchTickerMessages().then((messages)=>setTickerText(messages.join('\n')));
  }, []);

  function login() { if (pw === '123456') setOk(true); else alert('סיסמה שגויה'); }

  async function change(id: string, status: OrderStatus) {
    setBusy(id);
    const now = new Date().toISOString();
    const next = orders.map((o) => o.id === id ? { ...o, status, statusHistory: [...(o.statusHistory || []), { status, date: now }] } : o);
    setOrders(next); saveOrders(next);
    const order = next.find((o) => o.id === id);
    if (order) {
      await sendStatusEmail(order, statusMessages[status]);
      saveActivityLog({ type: 'status', title: 'סטטוס הזמנה עודכן', description: `הזמנה ${id} עודכנה ל-${status}` });
      setLogs(getActivityLogs());
      setMailNotice(`סטטוס הזמנה ${id} עודכן ל-${status} ונשלח מייל ללקוח.`);
      setTimeout(()=>setMailNotice(''),3500);
    }
    setBusy(null);
  }

  async function saveTicker(){
    await saveTickerMessages(tickerText.split('\n'));
    saveActivityLog({ type:'ticker', title:'הודעות רצות עודכנו', description:'מנהל האתר שמר הודעות חדשות לפס העליון.' });
    setLogs(getActivityLogs());
    setSaved(true); setTimeout(()=>setSaved(false),2500);
  }
  async function resetTicker(){
    setTickerText(DEFAULT_TICKER_MESSAGES.join('\n'));
    await saveTickerMessages(DEFAULT_TICKER_MESSAGES);
    saveActivityLog({ type:'ticker', title:'הודעות רצות אופסו', description:'ההודעות הרצות חזרו לברירת המחדל.' });
    setLogs(getActivityLogs());
    setSaved(true);setTimeout(()=>setSaved(false),2500);
  }

  const stats = useMemo(()=>{
    const today = dateKey(new Date());
    const month = new Date().toISOString().slice(0,7);
    const totalOrders=orders.length;
    const todayOrders=orders.filter((o)=>dateKey(new Date(o.createdAt))===today);
    const monthOrders=orders.filter((o)=>o.createdAt.slice(0,7)===month);
    const paid=orders.filter((o)=>['שולם','בטיפול','יצא למשלוח','הושלם'].includes(o.status));
    const completed=orders.filter((o)=>o.status==='הושלם').length;
    const inProgress=orders.filter((o)=>['ממתין לתשלום','שולם','הוזמן','בטיפול','יצא למשלוח'].includes(o.status)).length;
    const revenue=paid.reduce((s,o)=>s+o.total,0);
    const monthRevenue=monthOrders.reduce((s,o)=>s+(['שולם','בטיפול','יצא למשלוח','הושלם'].includes(o.status)?o.total:0),0);
    const avgDaily = totalOrders ? totalOrders / Math.max(1, new Set(orders.map(o=>dateKey(new Date(o.createdAt)))).size) : 0;
    const avgMonthly = monthOrders.length;
    const conversion = totalOrders ? Math.round((paid.length/totalOrders)*100) : 0;
    return {totalOrders,todayOrders:todayOrders.length,monthOrders:monthOrders.length,completed,inProgress,revenue,monthRevenue,avgDaily,avgMonthly,conversion};
  },[orders]);

  const last7 = useMemo(()=>Array.from({length:7}).map((_,i)=>{
    const d=new Date();d.setDate(d.getDate()-(6-i));
    const key=dateKey(d);
    const count=orders.filter(o=>dateKey(new Date(o.createdAt))===key).length;
    return {label:d.toLocaleDateString('he-IL',{weekday:'short'}),count};
  }),[orders]);

  const filteredOrders=orders.filter((o)=>{
    const text=`${o.id} ${o.customer.fullName} ${o.customer.email} ${o.customer.phone} ${o.customer.address}`;
    return (filter==='הכל'||o.status===filter)&&(!query||text.includes(query));
  });

  return <><Header /><main className="max-w-7xl mx-auto p-4 py-8"><section className="admin-hero rounded-[2rem] text-white p-7 md:p-10 mb-7 overflow-hidden relative"><div className="absolute -left-24 -top-24 w-72 h-72 rounded-full bg-orange-500/20 blur-2xl"></div><div className="absolute right-1/3 bottom-0 w-80 h-80 rounded-full bg-blue-400/10 blur-3xl"></div><div className="relative flex flex-col lg:flex-row justify-between gap-6"><div><span className="inline-flex bg-white/10 border border-white/15 rounded-full px-4 py-2 font-black">🧭 מרכז ניהול מקצועי</span><h1 className="text-4xl md:text-6xl font-black mt-3">דשבורד מנהלים — שחר העוגן</h1><p className="text-blue-100 mt-3 max-w-3xl leading-8">ניהול הזמנות, עדכוני סטטוס עם מייל ללקוח, עריכת הודעות רצות, מדדים עסקיים ותצוגת פעילות בזמן אמת.</p></div><div className="glass rounded-3xl p-5 min-w-64 text-slate-900"><p className="font-black text-brand">סטטוס מערכת</p><div className="mt-3 grid grid-cols-2 gap-2 text-sm"><span className="badge">Resend Ready</span><span className="badge">Supabase Ready</span><span className="badge">RLS</span><span className="badge">RTL</span></div></div></div></section>{!ok ? <div className="card p-7 max-w-md mx-auto"><div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 to-orange-500 text-white grid place-items-center text-3xl mb-4">🔐</div><h2 className="text-3xl font-black text-brand mb-2">כניסת מנהל</h2><p className="mb-4 text-slate-600">כניסה עם סיסמת הדגמה לניהול החנות.</p><input className="input mb-3" type="password" placeholder="סיסמה" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && login()} /><button className="btn w-full" onClick={login}>כניסה למערכת</button><p className="text-sm text-slate-500 mt-3">סיסמת דמו: 123456</p></div> : <div className="space-y-6">
  {mailNotice&&<div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white rounded-2xl px-5 py-3 shadow-2xl font-black">✅ {mailNotice}</div>}
  <div className="grid sm:grid-cols-2 xl:grid-cols-6 gap-4">
    <div className="admin-stat"><span>הזמנות היום</span><b>{stats.todayOrders}</b><small>עודכן בזמן אמת</small></div>
    <div className="admin-stat"><span>סה״כ הזמנות</span><b>{stats.totalOrders}</b><small>כל התקופה</small></div>
    <div className="admin-stat"><span>ממוצע יומי</span><b>{stats.avgDaily.toFixed(1)}</b><small>לפי ימי פעילות</small></div>
    <div className="admin-stat"><span>ממוצע חודשי</span><b>{stats.avgMonthly}</b><small>החודש הנוכחי</small></div>
    <div className="admin-stat"><span>הכנסות חודש</span><b>{nis(stats.monthRevenue)}</b><small>הזמנות ששולמו</small></div>
    <div className="admin-stat"><span>המרה לתשלום</span><b>{stats.conversion}%</b><small>שולם ומעלה</small></div>
  </div>

  <div className="grid xl:grid-cols-[1.15fr_.85fr] gap-5">
    <section className="card p-6"><div className="flex justify-between items-center mb-5"><div><span className="badge">📈 ביצועים</span><h2 className="text-3xl font-black text-brand mt-2">הזמנות בשבוע האחרון</h2></div><b className="text-brand">{stats.inProgress} בטיפול</b></div><div className="flex items-end gap-3 h-52 bg-gradient-to-b from-blue-50 to-white rounded-3xl p-5">{last7.map((d)=>{const max=Math.max(1,...last7.map(x=>x.count));return <div key={d.label} className="flex-1 text-center"><div className="mx-auto rounded-t-2xl bg-gradient-to-t from-blue-700 to-orange-400 shadow-lg" style={{height:`${Math.max(12,(d.count/max)*150)}px`}}></div><p className="mt-2 text-xs text-slate-500">{d.label}</p><b className="text-brand">{d.count}</b></div>})}</div></section>
    <section className="card p-6"><span className="badge">⚡ פעילות אחרונה</span><h2 className="text-3xl font-black text-brand mt-2 mb-4">לוג ניהול</h2><div className="space-y-3 max-h-64 overflow-auto chat-scroll">{logs.length?logs.slice(0,8).map((l)=><div className="rounded-2xl bg-slate-50 p-3 border border-blue-50" key={l.id}><b className="text-brand">{l.title}</b><p className="text-sm text-slate-600">{l.description}</p><small className="text-slate-400">{new Date(l.date).toLocaleString('he-IL')}</small></div>):<p className="text-slate-500">עדיין אין פעולות ניהול להצגה.</p>}</div></section>
  </div>

  <section className="card p-6 bg-gradient-to-br from-white to-blue-50"><div className="grid lg:grid-cols-[1fr_1.2fr] gap-5 items-start"><div><span className="badge">📢 הודעות רצות</span><h2 className="text-3xl font-black text-brand mt-3">עריכת פס העדכונים העליון</h2><p className="text-slate-600 mt-2">כל שורה היא הודעה נפרדת. לאחר לחיצה על שמור, הלקוח יראה את ההודעות החדשות בפס הרץ בראש האתר.</p><div className="flex flex-wrap gap-2 mt-4"><button className="btn" onClick={saveTicker}>שמור הודעות</button><button className="btn-secondary" onClick={resetTicker}>שחזור ברירת מחדל</button>{saved&&<span className="badge bg-emerald-50 text-emerald-700 border-emerald-100">נשמר בהצלחה</span>}</div></div><div><textarea className="input min-h-44 leading-8" value={tickerText} onChange={(e)=>setTickerText(e.target.value)} placeholder="כתבו כל הודעה בשורה נפרדת"/><div className="mt-3 rounded-2xl bg-orange-500 text-white p-3 overflow-hidden"><div className="ticker">🎉 {tickerText.split('\n').filter(Boolean).join(' | ')}</div></div></div></div></section>

  <section className="card p-4 md:p-6 overflow-hidden"><div className="flex flex-wrap justify-between gap-3 items-center mb-4"><div><span className="badge">📦 הזמנות</span><h2 className="text-3xl font-black text-brand mt-2">ניהול הזמנות ופעולות מנהל</h2></div><div className="flex gap-2"><input className="input w-64" placeholder="חיפוש לפי לקוח / טלפון / הזמנה" value={query} onChange={(e)=>setQuery(e.target.value)}/><select className="input w-44" value={filter} onChange={(e)=>setFilter(e.target.value as OrderStatus|'הכל')}><option>הכל</option>{statuses.map((s)=><option key={s}>{s}</option>)}</select><button className="btn-secondary" onClick={()=>setOrders(getOrders())}>רענון</button></div></div>
  <div className="grid gap-4">{filteredOrders.map((o) => <article key={o.id} className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm hover:shadow-xl transition"><div className="flex flex-col xl:flex-row gap-5 justify-between"><div className="grid md:grid-cols-4 gap-4 flex-1"><div><p className="text-xs text-slate-400">מספר הזמנה</p><b className="text-2xl text-brand">#{o.id}</b></div><div><p className="text-xs text-slate-400">לקוח</p><b>{o.customer.fullName}</b><p className="text-sm text-slate-500">{o.customer.phone}</p></div><div><p className="text-xs text-slate-400">פרטי קשר</p><p className="text-sm">{o.customer.email}</p><p className="text-sm text-slate-500">{o.customer.address}</p></div><div><p className="text-xs text-slate-400">תאריך וסכום</p><b>{nis(o.total)}</b><p className="text-sm text-slate-500">{new Date(o.createdAt).toLocaleString('he-IL')}</p></div></div><div className="xl:w-80 rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50 p-4"><div className="flex justify-between items-center gap-2"><span className={`inline-flex rounded-full border px-3 py-1 font-black ${statusStyle[o.status]}`}>{o.status}</span><span className="text-sm text-slate-500">{o.deliveryType}</span></div><select disabled={busy===o.id} className="input mt-3" value={o.status} onChange={(e) => change(o.id, e.target.value as OrderStatus)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select><div className="grid grid-cols-2 gap-2 mt-3"><button disabled={busy===o.id} className="btn-blue text-sm py-2" onClick={()=>change(o.id,'בטיפול')}>{busy===o.id?'שולח...':'סמן בטיפול'}</button><button disabled={busy===o.id} className="btn-secondary text-sm py-2" onClick={()=>change(o.id,'יצא למשלוח')}>יצא למשלוח</button>{['שולם','הושלם'].includes(o.status) && <Link className="btn col-span-2 text-sm py-2" href={`/invoice?id=${o.id}`}>צפייה בחשבונית</Link>}</div></div></div><div className="mt-4 flex flex-wrap gap-2">{o.items.map(i=><span key={i.id} className="badge bg-white">{i.name} × {i.qty}</span>)}</div></article>)}</div>{filteredOrders.length === 0 && <div className="text-center p-10"><div className="text-6xl mb-3">📭</div><h3 className="text-2xl font-black text-brand">אין הזמנות תואמות</h3><p className="text-slate-500 mt-2">שנו חיפוש/סינון או צרו הזמנה דרך אזור הלקוחות.</p></div>}</section>
  </div>}</main><WhatsApp /><AIChat /></>;
}
