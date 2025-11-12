import AnalyzerForm from '@/components/AnalyzerForm';
import EmailList from '@/components/EmailList';
import ResultsPanel from '@/components/ResultsPanel';
'use client';
import { useMemo, useState } from 'react';
import type { AnalysisResult } from '@/lib/analysis';

export default function Page() {
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem('analysisHistory');
      return raw ? (JSON.parse(raw) as AnalysisResult[]) : [];
    } catch {
      return [];
    }
  });

  const saveHistory = (r: AnalysisResult) => {
    const next = [r, ...history].slice(0, 50);
    setHistory(next);
    try { localStorage.setItem('analysisHistory', JSON.stringify(next)); } catch {}
  };

  const avgRisk = useMemo(() => {
    if (history.length === 0) return 0;
    return Math.round(history.reduce((s, r) => s + r.risk.score, 0) / history.length);
  }, [history]);

  return (
    <main className="container-max py-8">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Email Threat Analyzer</h1>
          <p className="text-slate-600">Paste raw emails, analyze risks, and monitor signals.</p>
        </div>
        <div className="hidden sm:flex gap-4 items-center">
          <div className="text-sm text-slate-600">Avg risk (last {history.length}):</div>
          <div className="text-xl font-semibold">{avgRisk}</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2">
          <AnalyzerForm onAnalyzed={(r) => { setResults(r); saveHistory(r); }} />
          <div className="mt-6">
            <ResultsPanel result={results} />
          </div>
        </section>
        <aside className="lg:col-span-1">
          <EmailList onSelect={(raw) => {
            fetch('/api/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ raw }) })
              .then((r) => r.json())
              .then((data: AnalysisResult) => { setResults(data); saveHistory(data); });
          }} />
        </aside>
      </div>
    </main>
  );
}
