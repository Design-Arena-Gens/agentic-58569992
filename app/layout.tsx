import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Email Threat Analyzer',
  description: 'Monitor and analyze emails for phishing and malware risks',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
