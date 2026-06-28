import { Review } from '@/types';

const reviews:Review[]=[
  {id:'d1',name:'דוד כהן',rating:5,comment:'הכי טוב בסביבה. מחירים הוגנים, שירות אדיב ומקצועי, וקיבלתי בדיוק את מה שהייתי צריך לשיפוץ.',createdAt:new Date().toISOString(),role:'קבלן שיפוצים',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'},
  {id:'d2',name:'רחל לוי',rating:5,comment:'הזמנתי צבעים לשיפוץ הדירה. ההמלצות היו מדויקות והכול היה ברור ונוח לאורך כל התהליך.',createdAt:new Date().toISOString(),role:'בעלת דירה',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80'},
  {id:'d3',name:'יוסי אברהם',rating:5,comment:'מגוון מוצרים רחב ואיכות מעולה. מחשבון הצבע חסך לי זמן וטעויות בכמויות.',createdAt:new Date().toISOString(),role:'אדריכל פנים',avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'},
  {id:'d4',name:'מיכל גרין',rating:4,comment:'שירות לקוחות מעולה, עזרו לי לבחור את הגוון הנכון וסיימתי את הפרויקט בזמן.',createdAt:new Date().toISOString(),role:'מעצבת בית',avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80'},
  {id:'d5',name:'אמיר שפירא',rating:5,comment:'חומרי הבנייה כאן ברמה גבוהה. אני מזמין בכמויות גדולות ותמיד מקבל מענה מהיר.',createdAt:new Date().toISOString(),role:'מנהל עבודה',avatar:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80'},
  {id:'d6',name:'נועה פרץ',rating:5,comment:'קניתי כלי עבודה לפרויקט בגינה — המוצרים איכותיים, האתר נוח וההזמנה הייתה פשוטה.',createdAt:new Date().toISOString(),role:'DIY ושיפוץ ביתי',avatar:'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80'},
];
export default function Reviews(){
  return <section><div className="text-center mb-8"><span className="text-4xl">⭐</span><h2 className="text-3xl font-black text-brand mt-2">מה אומרים הלקוחות שלנו</h2><p className="text-slate-500 mt-2">לקוחות מספרים על שירות מקצועי, אמין ומהיר</p></div><div className="grid md:grid-cols-3 gap-5">{reviews.map((r)=><div className="card p-6" key={r.id}><div className="text-yellow-400 text-xl mb-4">{'★'.repeat(r.rating)}<span className="text-slate-300">{'★'.repeat(5-r.rating)}</span></div><p className="text-slate-700 italic min-h-20 leading-8">״{r.comment}״</p><div className="border-t mt-5 pt-4 flex items-center gap-3"><div className="w-12 h-12 rounded-full overflow-hidden bg-blue-50 shrink-0">
    {/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.avatar} alt={r.name} className="w-full h-full object-cover" />
  </div><div><b className="text-brand">{r.name}</b><p className="text-xs text-slate-500">{r.role}</p></div></div></div>)}</div></section>;
}
