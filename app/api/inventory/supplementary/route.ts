import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import SupplementaryItem from '@/lib/models/SupplementaryItem';

// GET all supplementary categories
export async function GET() {
  try {
    await dbConnect();
    const categories = await SupplementaryItem.find({}).sort({ category: 1 });
    
    // If no categories exist, create default ones
    if (categories.length === 0) {
      const defaultCategories = [
        { category: 'sauces', items: '' },
        { category: 'oils', items: '' },
        { category: 'spices', items: '' },
        { category: 'pastes', items: '' },
        { category: 'powders', items: '' },
      ];
      
      await SupplementaryItem.insertMany(defaultCategories);
      const newCategories = await SupplementaryItem.find({}).sort({ category: 1 });
      return NextResponse.json({ success: true, data: newCategories });
    }
    
    return NextResponse.json({ success: true, data: categories });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch supplementary items' },
      { status: 500 }
    );
  }
}
