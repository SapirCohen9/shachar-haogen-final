import { Product } from '@/types';

const productImage = (id: string) => `/products/${id}.svg`;

export const products: Product[] = [
  { id: 'p1', name: 'צבע אקרילי טמבור', description: 'דלי צבע אקרילי איכותי לקירות פנים בגימור נקי וחלק.', price: 0, category: 'צבעים', image: '🎨', imageUrl: productImage('p1'), volume: '5 ליטר', recommended: true },
  { id: 'p2', name: 'צבע לקירות לבן 18 ליטר', description: 'דלי צבע לבן לכיסוי רחב של קירות ותקרות.', price: 0, category: 'צבעים', image: '🪣', imageUrl: productImage('p2'), volume: '18 ליטר', color: 'לבן' },
  { id: 'p3', name: 'צבע אפור טמבור 20 ליטר', description: 'דלי צבע אפור לכיסוי קירות פנים, מתאים לדוגמת חיפוש בבוט.', price: 0, category: 'צבעים', image: '🪣', imageUrl: productImage('p3'), volume: '20 ליטר', color: 'אפור', recommended: true },
  { id: 'p4', name: 'צבע לעץ', description: 'פחית צבע לעץ לשמירה וחידוש רהיטי עץ ומשטחים.', price: 0, category: 'עץ ומתכת', image: '🪵', imageUrl: productImage('p4'), recommended: false },
  { id: 'p5', name: 'מברשת צבע', description: 'מברשת צבע נוחה לצביעה מדויקת של פינות וקצוות.', price: 0, category: 'כלים', image: '🖌️', imageUrl: productImage('p5'), recommended: true },
  { id: 'p6', name: 'רולר מקצועי', description: 'רולר איכותי לצביעת קירות ותקרות במהירות.', price: 0, category: 'כלים', image: '🧰', imageUrl: productImage('p6'), recommended: false },
  { id: 'p7', name: 'שפכטל', description: 'כלי שפכטל למילוי, תיקון והחלקת קירות.', price: 0, category: 'כלים', image: '🔧', imageUrl: productImage('p7'), recommended: false },
  { id: 'p8', name: 'חומרי ניקוי לצבע', description: 'בקבוקי חומרי ניקוי להסרת לכלוך ושאריות צבע.', price: 0, category: 'ניקוי', image: '🧽', imageUrl: productImage('p8'), recommended: false },
  { id: 'p9', name: 'פריימר מקשר', description: 'פחית פריימר לשיפור היצמדות הצבע לקיר.', price: 0, category: 'פריימרים', image: '⚗️', imageUrl: productImage('p9'), recommended: false },
  { id: 'p10', name: 'סט כלי עבודה לצביעה', description: 'סט רולר, מברשת ומגש לעבודות צבע ושיפוץ קלות.', price: 0, category: 'כלים', image: '🛠️', imageUrl: productImage('p10'), recommended: false },
  { id: 'r1', name: 'סרט הדבקה', description: 'סרט הדבקה לצביעה ולשמירה על קווים נקיים.', price: 0, category: 'מומלצים', image: '📏', imageUrl: productImage('r1'), recommended: true },
  { id: 'r2', name: 'מגש צבע', description: 'מגש צבע נוח לעבודה עם רולר.', price: 0, category: 'מומלצים', image: '🥣', imageUrl: productImage('r2'), recommended: true },
  { id: 'r3', name: 'כפפות עבודה', description: 'כפפות עבודה לשמירה על ידיים נקיות ומוגנות.', price: 0, category: 'מומלצים', image: '🧤', imageUrl: productImage('r3'), recommended: true },
  { id: 'r4', name: 'נייר ליטוש', description: 'נייר ליטוש להכנת קירות ועץ לפני צביעה.', price: 0, category: 'מומלצים', image: '📄', imageUrl: productImage('r4'), recommended: true },
];

export const recommendedProducts = products.filter((p) => p.recommended);
