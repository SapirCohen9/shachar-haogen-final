export default function Footer(){
  return <footer className="no-print bg-[#071a35] text-white mt-14 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8 text-right">
      <div><div className="flex items-center gap-3 mb-3"><span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-2xl">⚓</span><div><b className="text-2xl">שחר העוגן</b><p className="text-blue-100 text-sm">חומרי בנייה • צבעים • כלים</p></div></div><p className="text-blue-100 leading-8">חנות מקצועית לחומרי בנייה, צבעים וכלי עבודה. הכל במקום אחד, עם שירות אישי ומהיר.</p></div>
      <div><h3 className="text-orange-400 font-black text-xl mb-4">קטגוריות</h3><ul className="space-y-3 text-blue-100"><li>צבעים</li><li>פריימרים ומקשרים</li><li>כלי עבודה</li><li>חומרי ניקוי</li></ul></div>
      <div><h3 className="text-orange-400 font-black text-xl mb-4">צור קשר</h3><ul className="space-y-3 text-blue-100"><li>📞 054-998-3382</li><li>✉️ info@haogen.co.il</li><li>📍 ז׳בוטינסקי 115, רמת גן</li><li>🕘 09:00–20:00</li></ul></div>
      <div><h3 className="text-orange-400 font-black text-xl mb-4">שירות לקוחות</h3><ul className="space-y-3 text-blue-100"><li>מעקב הזמנה</li><li>מדיניות משלוחים</li><li>שאלות נפוצות</li><li>אחריות ושירות</li></ul></div>
    </div>
    <div className="border-t border-white/10 py-5 text-center text-blue-100">© 2026 שחר העוגן — כל הזכויות שמורות</div>
  </footer>;
}
