import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import SupplementaryItem from '@/lib/models/SupplementaryItem';

export async function POST() {
  try {
    await dbConnect();

    // Delete ALL existing supplementary items (old schema)
    const deleteResult = await SupplementaryItem.deleteMany({});
    console.log(`Deleted ${deleteResult.deletedCount} old supplementary items`);

    // Create the 5 new category-based items
    const defaultCategories = [
      { category: 'sauces', items: '' },
      { category: 'oils', items: '' },
      { category: 'spices', items: '' },
      { category: 'pastes', items: '' },
      { category: 'powders', items: '' },
    ];

    const created = await SupplementaryItem.insertMany(defaultCategories);
    console.log(`Created ${created.length} new category items`);

    return NextResponse.json({
      success: true,
      message: 'Successfully cleaned up supplementary items',
      deleted: deleteResult.deletedCount,
      created: created.length,
    });
  } catch (error: any) {
    console.error('Cleanup error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to cleanup supplementary items',
      },
      { status: 500 }
    );
  }
}
