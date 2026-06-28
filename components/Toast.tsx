'use client';
import { Product } from '@/types';
import Link from 'next/link';

type Props = {
  product: Product | null;
  onUndo: () => void;
  onClose: () => void;
};

export default function Toast({ product, onUndo, onClose }: Props) {
  if (!product) return null;
  return (
    <div className="no-print fixed top-28 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,560px)] rounded-3xl border border-emerald-100 bg-white shadow-2xl overflow-hidden animate-toast-in" role="status" aria-live="polite">
      <div className="p-4 md:p-5 flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-3xl grid place-items-center shrink-0">😊</div>
        <div className="flex-1 text-right">
          <b className="text-brand text-lg">המוצר התווסף בהצלחה לעגלת הקניות שלך</b>
          <p className="text-slate-600 mt-1">{product.name} נוסף לסל. אפשר להמשיך בקנייה או להסיר אותו מהסל.</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Link href="/cart" className="btn text-sm py-2">המשך לעגלת הקניות</Link>
            <button className="btn-secondary text-sm py-2" onClick={onUndo}>הסר את המוצר מסל הקניות שלך</button>
          </div>
        </div>
        <button aria-label="סגירת הודעה" onClick={onClose} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">×</button>
      </div>
      <div className="h-1 bg-emerald-100"><div className="h-full bg-emerald-500 animate-toast-bar" /></div>
    </div>
  );
}
