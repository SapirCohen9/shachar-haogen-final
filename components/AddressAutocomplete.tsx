'use client';
import { useMemo, useState } from 'react';

const demoAddresses = [
  'הופיין 22, חולון, 5830123, ישראל',
  'הופיין 22, ראשון לציון, 7526611, ישראל',
  'דיזנגוף 100, תל אביב-יפו, 6433222, ישראל',
  'ז׳בוטינסקי 50, רמת גן, 5252007, ישראל',
  'ההסתדרות 12, פתח תקווה, 4941704, ישראל',
];

export default function AddressAutocomplete({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  const suggestions = useMemo(() => {
    if (!value || value.length < 2) return [];
    return demoAddresses.filter((a) => a.includes(value) || value.includes('הופיין')).slice(0, 4);
  }, [value]);

  return (
    <div className="relative">
      <input className="input" placeholder="התחילו להקליד כתובת, למשל הופיין 22" value={value} onFocus={() => setFocused(true)} onChange={(e) => onChange(e.target.value)} />
      {focused && suggestions.length > 0 && (
        <div className="absolute z-20 mt-1 w-full card overflow-hidden">
          {suggestions.map((s) => (
            <button key={s} type="button" className="block w-full text-right p-3 hover:bg-blue-50" onMouseDown={() => { onChange(s); setFocused(false); }}>{s}</button>
          ))}
        </div>
      )}
      <p className="text-xs text-slate-500 mt-1">בדמו מוצגות הצעות מקומיות. בגרסת production מחברים Google Places API דרך משתנה סביבה.</p>
    </div>
  );
}
