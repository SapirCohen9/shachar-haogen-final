'use client';
import { useMemo, useState } from 'react';

type Mode = 'wall' | 'room';

const coverageBySurface: Record<string, number> = {
  'קיר פנימי חלק': 10,
  'קיר חיצוני / טיח מחוספס': 7,
  'עץ': 9,
  'מתכת': 8,
};

function num(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export default function PaintCalculator(){
  const [mode,setMode]=useState<Mode>('room');
  const [wallW,setWallW]=useState('');
  const [wallH,setWallH]=useState('');
  const [roomL,setRoomL]=useState('');
  const [roomW,setRoomW]=useState('');
  const [roomH,setRoomH]=useState('');
  const [doors,setDoors]=useState('1');
  const [windows,setWindows]=useState('1');
  const [coats,setCoats]=useState('2');
  const [surface,setSurface]=useState('קיר פנימי חלק');
  const [primer,setPrimer]=useState('לא');
  const [submitted,setSubmitted]=useState(false);

  const result = useMemo(() => {
    const singleWallArea = num(wallW) * num(wallH);
    const roomArea = 2 * (num(roomL) + num(roomW)) * num(roomH);
    const openings = (num(doors) * 1.8) + (num(windows) * 1.2);
    const baseArea = mode === 'room' ? Math.max(0, roomArea - openings) : singleWallArea;
    const coverage = coverageBySurface[surface] || 10;
    const waste = 1.12;
    const liters = Math.ceil((baseArea * num(coats) * waste) / coverage);
    const primerLiters = primer === 'כן' ? Math.ceil((baseArea * 1.08) / 12) : 0;
    return { baseArea, liters, primerLiters, coverage };
  }, [mode, wallW, wallH, roomL, roomW, roomH, doors, windows, coats, surface, primer]);

  const missing = [] as string[];
  if (mode === 'wall') {
    if (!num(wallW)) missing.push('רוחב קיר');
    if (!num(wallH)) missing.push('גובה קיר');
  } else {
    if (!num(roomL)) missing.push('אורך חדר');
    if (!num(roomW)) missing.push('רוחב חדר');
    if (!num(roomH)) missing.push('גובה חדר');
  }
  if (!num(coats)) missing.push('מספר שכבות');

  return <section className="card p-6 md:p-8 overflow-hidden relative"><div className="absolute -left-16 -top-16 w-40 h-40 rounded-full bg-orange-100"></div><div className="relative"><span className="badge">כלי עזר מקצועי</span><h2 className="text-3xl font-black text-brand mt-2 mb-2">מחשבון צבע</h2><p className="text-slate-600 mb-6 leading-8">החישוב מתבסס על שטח אמיתי לצביעה, מספר שכבות, סוג משטח, פתחים ופחת עבודה מקצועי. הזינו את כל הנתונים ורק אז תקבלו המלצת ליטרים.</p>
    <div className="grid md:grid-cols-2 gap-3 mb-5"><button className={mode==='room'?'btn-blue':'btn-secondary'} onClick={()=>setMode('room')}>חישוב חדר מלא</button><button className={mode==='wall'?'btn-blue':'btn-secondary'} onClick={()=>setMode('wall')}>חישוב קיר בודד</button></div>
    <div className="grid lg:grid-cols-3 gap-5">
      <div className="bg-slate-50 rounded-3xl p-5 lg:col-span-2"><h3 className="font-black text-brand mb-4">שאלות החישוב</h3>
        {mode==='room'?<div className="grid sm:grid-cols-3 gap-3"><input className="input" type="number" min="0" step="0.1" placeholder="אורך חדר במטרים" value={roomL} onChange={(e)=>setRoomL(e.target.value)}/><input className="input" type="number" min="0" step="0.1" placeholder="רוחב חדר במטרים" value={roomW} onChange={(e)=>setRoomW(e.target.value)}/><input className="input" type="number" min="0" step="0.1" placeholder="גובה חדר במטרים" value={roomH} onChange={(e)=>setRoomH(e.target.value)}/><input className="input" type="number" min="0" placeholder="מספר דלתות" value={doors} onChange={(e)=>setDoors(e.target.value)}/><input className="input" type="number" min="0" placeholder="מספר חלונות" value={windows} onChange={(e)=>setWindows(e.target.value)}/></div>:<div className="grid sm:grid-cols-2 gap-3"><input className="input" type="number" min="0" step="0.1" placeholder="רוחב קיר במטרים" value={wallW} onChange={(e)=>setWallW(e.target.value)}/><input className="input" type="number" min="0" step="0.1" placeholder="גובה קיר במטרים" value={wallH} onChange={(e)=>setWallH(e.target.value)}/></div>}
        <div className="grid sm:grid-cols-3 gap-3 mt-3"><select className="input" value={surface} onChange={(e)=>setSurface(e.target.value)}>{Object.keys(coverageBySurface).map((x)=><option key={x}>{x}</option>)}</select><select className="input" value={coats} onChange={(e)=>setCoats(e.target.value)}><option value="1">שכבה אחת</option><option value="2">2 שכבות</option><option value="3">3 שכבות</option></select><select className="input" value={primer} onChange={(e)=>setPrimer(e.target.value)}><option>לא</option><option>כן</option></select></div>
        <button className="btn mt-5" onClick={()=>setSubmitted(true)}>חשב כמות צבע מקצועית</button>
      </div>
      <div className="bg-gradient-to-br from-[#0b1731] to-[#123b75] text-white rounded-3xl p-6 flex flex-col justify-between"><div><h3 className="font-black mb-3">תוצאה מקצועית</h3><p className="text-blue-100 text-sm leading-7">נציג תוצאה רק לאחר שהוזנו כל הנתונים הנדרשים.</p></div>{submitted&&missing.length? <div className="mt-6 bg-white/10 rounded-2xl p-4"><b>חסרים נתונים:</b><p className="text-blue-100 mt-2">{missing.join(', ')}</p></div> : submitted ? <div className="mt-6"><p className="text-blue-100">שטח נטו לצביעה</p><b className="text-4xl">{result.baseArea.toFixed(1)} מ״ר</b><p className="mt-4 text-blue-100">כמות צבע מומלצת</p><b className="text-4xl text-orange-300">כ-{result.liters} ליטר</b>{result.primerLiters>0&&<p className="mt-3 text-blue-100">מומלץ גם כ-{result.primerLiters} ליטר פריימר.</p>}<p className="text-xs text-blue-100 mt-4">כולל פחת עבודה משוער של 12% וכיסוי ממוצע של {result.coverage} מ״ר לליטר לשכבה.</p></div> : <div className="mt-6 text-blue-100">מלאו נתונים ולחצו חישוב.</div>}</div>
    </div></div></section>;
}
