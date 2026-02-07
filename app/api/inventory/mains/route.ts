import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import MainItem from '@/lib/models/MainItem';

// GET all main items
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    const query = status ? { status } : {};
    const items = await MainItem.find(query).sort({ status: -1, category: 1, name: 1 });
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

// POST create new main item
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const item = await MainItem.create(body);
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create item' },
      { status: 400 }
    );
  }
}
