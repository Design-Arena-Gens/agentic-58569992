"use client";
import { useState } from 'react';
import type { AnalysisResult } from '@/lib/analysis';

export default function AnalyzerForm({ onAnalyzed }: { onAnalyzed: (r: AnalysisResult) => void }) {
  const [raw, setRaw] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null); setLoading(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: AnalysisResult = await res.json();
      onAnalyzed(data);
    } catch (e: any) {
      setError(e.message || 'Failed to analyze');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 p-4 bg-white">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">Analyze an email</h2>
        <div className="text-xs text-slate-500">Paste full raw email with headers</div>
      </div>
      <textarea
        className="w-full min-h-[220px] font-mono text-sm rounded border-slate-300 focus:border-brand-500 focus:ring-brand-500"
        placeholder="From: Security Alert <no-reply@example.com>\nTo: you@example.org\nSubject: Verify your account\n..."
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
      />
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={submit}
          disabled={loading || raw.trim().length < 10}
          className="px-4 py-2 rounded bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50"
        >{loading ? 'Analyzing?' : 'Analyze'}</button>
        <button
          onClick={() => setRaw('')}
          className="px-3 py-2 rounded border border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
        >Clear</button>
        {error && <div className="text-sm text-red-600 ml-2">{error}</div>}
      </div>
    </div>
  );
}
