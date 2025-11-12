import { NextResponse } from 'next/server';
import { analyzeEmail } from '@/lib/analysis';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { raw } = await req.json();
    if (!raw || typeof raw !== 'string' || raw.trim().length < 10) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }
    const result = analyzeEmail(raw);
    return NextResponse.json(result);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Failed' }, { status: 500 });
  }
}
