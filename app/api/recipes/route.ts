import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Recipe from '@/lib/models/Recipe';

// GET all recipes
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    
    const query = search
      ? { $text: { $search: search } }
      : {};
    
    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: recipes });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch recipes' },
      { status: 500 }
    );
  }
}

// POST create new recipe
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const recipe = await Recipe.create(body);
    return NextResponse.json({ success: true, data: recipe }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create recipe' },
      { status: 400 }
    );
  }
}
