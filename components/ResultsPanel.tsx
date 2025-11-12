"use client";
import type { AnalysisResult } from '@/lib/analysis';

export default function ResultsPanel({ result }: { result: AnalysisResult | null }) {
  if (!result) {
    return (
      <div className="rounded-lg border border-slate-200 p-4 bg-white">
        <div className="text-slate-500 text-sm">No analysis yet. Select a sample or paste an email.</div>
      </div>
    );
  }

  const riskColor = result.risk.score >= 80 ? 'text-red-600' : result.risk.score >= 40 ? 'text-amber-600' : 'text-emerald-600';

  return (
    <div className="rounded-lg border border-slate-200 p-4 bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">Risk score: <span className={riskColor}>{result.risk.score}</span></h3>
          <div className="text-slate-600 text-sm">{result.risk.label}</div>
        </div>
        <div className="text-xs text-slate-500">Analyzed at {new Date(result.meta.analyzedAt).toLocaleString()}</div>
      </div>

      <div className="mt-4 grid md:grid-cols-3 gap-4">
        <div className="col-span-2">
          <h4 className="font-medium mb-2">Findings</h4>
          <ul className="space-y-2">
            {result.findings.map((f, i) => (
              <li key={i} className="border rounded p-3">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{f.title}</div>
                  <span className={`text-xs px-2 py-0.5 rounded ${f.severity === 'high' ? 'bg-red-50 text-red-700' : f.severity === 'medium' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{f.severity}</span>
                </div>
                <div className="text-sm text-slate-700 mt-1">{f.description}</div>
                {f.indicator && <div className="text-xs text-slate-500 mt-1">Indicator: <code className="px-1.5 py-0.5 bg-slate-100 rounded">{f.indicator}</code></div>}
                {f.remediation && <div className="text-xs text-slate-500 mt-1">Action: {f.remediation}</div>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-2">Parsed headers</h4>
          <div className="text-sm text-slate-700 space-y-1">
            <div><span className="text-slate-500">From:</span> {result.headers.from?.raw || '?'}</div>
            <div><span className="text-slate-500">To:</span> {result.headers.to || '?'}</div>
            <div><span className="text-slate-500">Subject:</span> {result.headers.subject || '?'}</div>
            <div><span className="text-slate-500">SPF:</span> {result.auth.spf}</div>
            <div><span className="text-slate-500">DKIM:</span> {result.auth.dkim}</div>
            <div><span className="text-slate-500">DMARC:</span> {result.auth.dmarc}</div>
            {result.links.length > 0 && (
              <div className="mt-3">
                <h5 className="font-medium">Links</h5>
                <ul className="list-disc ml-5 text-xs">
                  {result.links.map((l, i) => <li key={i}><a className="text-brand-700 hover:underline break-all" href={l} target="_blank" rel="noreferrer noopener">{l}</a></li>)}
                </ul>
              </div>
            )}
            {result.attachments.length > 0 && (
              <div className="mt-3">
                <h5 className="font-medium">Attachments</h5>
                <ul className="list-disc ml-5 text-xs">
                  {result.attachments.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
