"use client";
import { useEffect, useState } from 'react';

export default function EmailList({ onSelect }: { onSelect: (raw: string) => void }) {
  const [emails, setEmails] = useState<{ id: string; subject: string; from: string; raw: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/samples.json').then(r => r.json()).then((d) => { setEmails(d); setLoading(false); });
  }, []);

  return (
    <div className="rounded-lg border border-slate-200 p-4 bg-white">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Sample inbox</h3>
        <div className="text-xs text-slate-500">Click to analyze</div>
      </div>
      {loading ? (
        <div className="text-sm text-slate-500">Loading samples?</div>
      ) : (
        <ul className="divide-y">
          {emails.map(e => (
            <li key={e.id} className="py-2 cursor-pointer hover:bg-slate-50 rounded" onClick={() => onSelect(e.raw)}>
              <div className="text-sm font-medium truncate">{e.subject}</div>
              <div className="text-xs text-slate-600 truncate">{e.from}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
