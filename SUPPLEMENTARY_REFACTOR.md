# Supplementary Items Refactoring

## Changes Made

### 1. Database Model Update
**File**: `lib/models/SupplementaryItem.ts`

Changed from individual items to category-based storage:
- **Old**: Each spice/oil/sauce was a separate document
- **New**: One document per category with comma-separated items

**New Schema**:
```typescript
{
  category: 'sauces' | 'oils' | 'spices' | 'pastes' | 'powders' | 'other',
  items: string, // Comma-separated: "olive oil, vegetable oil, sesame oil"
}
```

### 2. API Routes Updated
**File**: `app/api/inventory/supplementary/route.ts`
- GET now returns 5 default categories (auto-created if empty)
- Removed POST (no longer creating individual items)

**File**: `app/api/inventory/supplementary/[id]/route.ts`
- PUT now only updates the `items` string field
- Removed DELETE (categories are permanent)

### 3. New UI Components

**File**: `components/inventory/SupplementaryCategoryCard.tsx`
- Displays category name and item count
- Shows items as tags/chips
- Edit button to modify items

**File**: `components/inventory/EditSupplementaryModal.tsx`
- Textarea for comma-separated input
- Live preview of items as tags
- Simple save/cancel interface

### 4. Inventory Page Refactored
**File**: `app/inventory/page.tsx`
- Separate handling for supplementary vs mains
- Supplementary tab shows category cards (no search needed)
- Mains tab keeps original functionality with FAB
- No "+ Add" button for supplementary (just edit existing categories)

### 5. Recipe Generation Updated
**File**: `app/api/gemini/recipe/route.ts`
- Parses comma-separated items from categories
- Flattens all supplementary items into a single array
- Passes to Gemini for recipe generation

## User Experience

### Supplementary Items (New Flow)
1. Go to Inventory → Supplementary tab
2. See 5 default categories: Sauces, Oils, Spices, Pastes, Powders
3. Tap "Edit" on any category
4. Enter items separated by commas
5. See live preview as tags
6. Save

**Example**:
```
Category: Oils
Items: olive oil, vegetable oil, sesame oil, coconut oil

Category: Spices
Items: salt, pepper, cumin, coriander, turmeric, paprika, chili powder
```

### Main Items (Unchanged)
1. Go to Inventory → Mains tab
2. Tap "+" button to add items
3. Each item is separate with status tracking
4. Full CRUD operations

## Benefits

✅ **Simpler UX**: No need to add 30+ individual spice entries
✅ **Faster Setup**: Just type comma-separated lists
✅ **Better Organization**: Items grouped by type
✅ **Cleaner Database**: 5 documents instead of 50+
✅ **Easy Editing**: Modify entire category at once
✅ **Recipe Generation**: Still works perfectly - all items flattened

## Migration Notes

If you had old supplementary items, they won't appear anymore. That's fine since this is early development. The app will auto-create 5 empty categories on first load.

To populate them, just edit each category and paste your items:
- **Sauces**: soy sauce, fish sauce, oyster sauce, tomato sauce
- **Oils**: olive oil, vegetable oil, sesame oil
- **Spices**: salt, pepper, cumin, coriander, turmeric
- **Pastes**: tomato paste, curry paste, chili paste
- **Powders**: flour, baking powder, cornstarch

## Technical Notes

- Categories are fixed (cannot add/delete categories through UI)
- To add new categories, modify the enum in the model and add to default list
- Items string is plain text - parsing happens at runtime
- No validation on item format (user can enter anything)
- Recipe generation flattens all categories into one array
