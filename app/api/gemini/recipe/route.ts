import { NextResponse } from 'next/server';
import { generateRecipe } from '@/lib/gemini';
import dbConnect from '@/lib/mongodb';
import MainItem from '@/lib/models/MainItem';
import SupplementaryItem from '@/lib/models/SupplementaryItem';

export async function POST(request: Request) {
  try {
    const { dishName, requiredMains } = await request.json();

    if (!dishName) {
      return NextResponse.json(
        { success: false, error: 'Dish name is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Get all main items (we'll filter by quantity client-side or here)
    const allMains = await MainItem.find({});
    
    // Filter out items with quantity "0" or empty
    const availableMains = allMains.filter(item => {
      const qty = item.quantity?.trim() || '';
      return qty !== '' && qty !== '0';
    });
    
    const supplementaryCategories = await SupplementaryItem.find({});

    // Parse supplementary items from comma-separated strings
    const supplementaryItems: string[] = [];
    supplementaryCategories.forEach((category) => {
      if (category.items) {
        const items = category.items.split(',').map(item => item.trim()).filter(item => item);
        supplementaryItems.push(...items);
      }
    });

    // Check if required mains are available
    if (requiredMains && Array.isArray(requiredMains)) {
      const availableMainNames = availableMains.map((item) =>
        item.name.toLowerCase()
      );
      const missingMains = requiredMains.filter(
        (required: string) =>
          !availableMainNames.some((available) =>
            available.includes(required.toLowerCase())
          )
      );

      if (missingMains.length > 0) {
        return NextResponse.json({
          success: false,
          error: 'Missing required ingredients',
          missingMains,
        });
      }
    }

    // Generate recipe
    const mainNames = availableMains.map((item) => item.name);

    const recipe = await generateRecipe(dishName, mainNames, supplementaryItems);

    return NextResponse.json({
      success: true,
      data: recipe,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate recipe' },
      { status: 500 }
    );
  }
}
