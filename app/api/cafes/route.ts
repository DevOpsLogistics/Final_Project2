import { NextResponse } from 'next/server';
import { getCafeData } from '@/lib/excel';

export async function GET() {
  try {
    const data = getCafeData();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cafe data' }, { status: 500 });
  }
}
