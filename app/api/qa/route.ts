import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import QAPair from '@/lib/models/QAPair';

// GET all Q&A pairs
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    
    const query = search
      ? { $text: { $search: search } }
      : {};
    
    const qaPairs = await QAPair.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: qaPairs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch Q&A pairs' },
      { status: 500 }
    );
  }
}

// POST create new Q&A pair
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const qaPair = await QAPair.create(body);
    return NextResponse.json({ success: true, data: qaPair }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create Q&A pair' },
      { status: 400 }
    );
  }
}
