# Cooking App with AI Assistant - Product Requirements Document (PRD)

## 1. Product Overview

### 1.1 Purpose
A personal mobile cooking assistant app that helps manage kitchen inventory and generates recipes using AI (Gemini Flash), optimized for ingredients you already have on hand.

### 1.2 Target User
Single user (personal use only) - no authentication, scaling, or multi-user concerns needed.

### 1.3 Platform
Mobile app (local storage, no backend required)

### 1.4 Technology Constraints
- **AI Model**: Google Gemini Flash (free tier)
- **No paid services**: All features must use free APIs/services
- **Local-first**: SQLite or similar for local data storage

---

## 2. Core Features

### 2.1 Inventory Management

#### 2.1.1 Supplementary Items
**Description**: Static inventory of long-lasting items (spices, sauces, condiments)

**Requirements**:
- Add/edit/delete supplementary items
- Items persist indefinitely unless manually removed
- Simple list view with search functionality
- Categories for organization (spices, sauces, oils, condiments, etc.)

**Data Fields**:
- Item name
- Category
- Date added
- Notes (optional)

#### 2.1.2 Main Items
**Description**: Dynamic inventory of primary ingredients that need regular refreshing

**Requirements**:
- Quick-add interface for shopping trips
- Mark items as "available" or "used up"
- Visual indicators for item status
- Weekly reminder system to refresh available mains
- Ability to set common shopping list items for quick re-adding

**Data Fields**:
- Item name
- Category (protein, grain, vegetable, dairy, etc.)
- Quantity (optional)
- Date added
- Status (available/used)
- Expiration reminder (optional)

**User Flows**:
1. **Adding after shopping**: Tap "Add Mains" → Select from recent/common items OR add new → Mark as available
2. **Weekly refresh**: Notification prompts "Update your mains inventory" → Show all current mains with toggle switches

---

### 2.2 AI Recipe Guidance

#### 2.2.1 General Q&A
**Description**: Ask cooking-related questions and save answers for future reference

**Requirements**:
- Free-text input for questions
- AI-generated responses using Gemini Flash
- Automatic saving of Q&A pairs
- Search functionality to find previous Q&As
- Prevent duplicate questions (search existing Q&As first, show match if found)

**User Flow**:
1. User types question
2. App searches saved Q&As for similar questions
3. If match found (>70% similarity), show saved answer with option to "Ask Again"
4. If no match, send to Gemini Flash API
5. Display answer and save to Q&A database

**Data Fields**:
- Question
- Answer
- Date asked
- Tags (auto-generated or manual)

#### 2.2.2 Recipe Generation
**Description**: Generate recipes based on available inventory and user preferences

**Requirements**:
- **Input**: User specifies desired dish/mains to use
- **Inventory Check**: 
  - Cross-reference with available mains
  - If required main missing → notify user, suggest alternatives
  - If supplementary items missing → proceed but list at end
- **Recipe Output**:
  - Recipe name
  - Ingredients list (with quantities)
  - Step-by-step instructions
  - Cooking time estimates
  - Missing supplementary items (if any)
  - Notes/tips
- **Save Recipe**: Store generated recipes for future reference
- **Recipe Library**: Browse and search saved recipes

**User Flow**:
1. User requests recipe (e.g., "I want to make pasta and chicken parm")
2. App parses main ingredients from request
3. Check inventory:
   - If chicken available ✓
   - If pasta available ✓
   - If mozzarella missing → "You don't have mozzarella. Would you like a recipe for [alternative] instead?"
4. Generate recipe using Gemini Flash with context:
   - Available supplementary items
   - Available mains
   - User request
5. Display recipe with clear sections
6. Option to save recipe

**Gemini Flash Prompt Structure**:
```
You are a cooking assistant. Generate a recipe based on:
- Desired dish: [user input]
- Available mains: [list from inventory]
- Available supplementary items: [list from inventory]

If any common supplementary items are missing, list them separately.
Format the recipe as:
- Title
- Prep time
- Cook time
- Ingredients (with quantities)
- Instructions (numbered steps)
- Notes
```

**Data Fields**:
- Recipe name
- Ingredients list (JSON array)
- Instructions (JSON array of steps)
- Prep time
- Cook time
- Notes
- Date created
- Date last made (optional)
- Rating (optional)

---

### 2.3 MyFitnessPal Integration (Optional/Future)

**Description**: Calculate recipe macros and add to MyFitnessPal

**Requirements**:
- Use MyFitnessPal API (if available for free) or alternative nutrition API
- Calculate total macros for recipe
- Display per-serving macros
- Quick-add button to log in MyFitnessPal

**Notes**: 
- Research MyFitnessPal API availability (may require premium)
- Fallback: Use free nutrition APIs (USDA FoodData Central, Edamam free tier)
- This feature is Phase 2 priority

---

## 3. Technical Requirements

### 3.1 Data Storage
- **Local SQLite database** for all data persistence
- Tables:
  - `supplementary_items`
  - `main_items`
  - `qa_pairs`
  - `recipes`
  - `app_settings`

### 3.2 AI Integration
- **Google Gemini Flash API**
- Free tier: 15 requests per minute, 1500 per day
- API key stored locally (environment variable or secure storage)
- Error handling for rate limits and API failures

### 3.3 Notifications
- Weekly reminder for inventory refresh
- Local push notifications (no server required)
- User can configure day/time in settings

### 3.4 Offline Capability
- All saved data accessible offline
- AI features require internet connection
- Clear indicators when offline

---

## 4. User Interface Requirements

### 4.1 Navigation Structure
```
Bottom Navigation:
├── Inventory
│   ├── Supplementary (tab)
│   └── Mains (tab)
├── Assistant (AI Chat)
├── Recipes (Saved)
└── Settings
```

### 4.2 Key Screens

#### Inventory Screen
- Two tabs: Supplementary | Mains
- Add button (floating action button)
- List view with categories
- Search bar at top
- Swipe actions: Edit, Delete

#### Assistant Screen
- Chat-like interface
- Input field at bottom
- "Ask Question" and "Generate Recipe" buttons/modes
- Message history
- Each response has "Save" indicator if already saved

#### Recipes Screen
- Grid or list view of saved recipes
- Search and filter options
- Tap to view full recipe
- Recipe detail view with ingredients, instructions, notes

#### Settings Screen
- Manage Gemini API key
- Notification preferences
- Data export/import
- Clear data options

---

## 5. MVP Scope (Phase 1)

**Must Have**:
1. ✅ Supplementary inventory management
2. ✅ Main inventory management
3. ✅ Weekly reminder for inventory refresh
4. ✅ AI Q&A with saved history
5. ✅ Recipe generation based on inventory
6. ✅ Recipe saving and library

**Nice to Have** (Phase 2):
1. ⏳ MyFitnessPal integration
2. ⏳ Recipe ratings and favorites
3. ⏳ Shopping list generation
4. ⏳ Meal planning calendar

---

## 6. Development Stack Recommendations

### Option 1: React Native + Expo
- Cross-platform (iOS/Android)
- Large community, good documentation
- Expo SQLite for local storage
- React Native Paper or NativeBase for UI

### Option 2: Flutter
- Fast performance
- Beautiful UI out of the box
- sqflite package for database
- Good offline support

### Recommended: **React Native + Expo** (easier for rapid development)

**Key Dependencies**:
- `expo-sqlite` - Local database
- `expo-notifications` - Weekly reminders
- `@google/generative-ai` - Gemini Flash SDK
- `react-navigation` - Navigation
- `react-native-paper` - UI components
- `expo-secure-store` - API key storage

---

## 7. Data Models

### Supplementary Items
```javascript
{
  id: INTEGER PRIMARY KEY,
  name: TEXT,
  category: TEXT,
  date_added: TIMESTAMP,
  notes: TEXT
}
```

### Main Items
```javascript
{
  id: INTEGER PRIMARY KEY,
  name: TEXT,
  category: TEXT,
  quantity: TEXT,
  date_added: TIMESTAMP,
  status: TEXT ('available'|'used'),
  expiration_date: DATE
}
```

### Q&A Pairs
```javascript
{
  id: INTEGER PRIMARY KEY,
  question: TEXT,
  answer: TEXT,
  date_asked: TIMESTAMP,
  tags: TEXT (JSON array)
}
```

### Recipes
```javascript
{
  id: INTEGER PRIMARY KEY,
  name: TEXT,
  ingredients: TEXT (JSON array),
  instructions: TEXT (JSON array),
  prep_time: INTEGER,
  cook_time: INTEGER,
  notes: TEXT,
  date_created: TIMESTAMP,
  date_last_made: TIMESTAMP,
  rating: INTEGER
}
```

---

## 8. API Integration Details

### Gemini Flash API
**Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`

**Request Format**:
```javascript
{
  contents: [{
    parts: [{
      text: "Your prompt here"
    }]
  }]
}
```

**Rate Limits**:
- Free tier: 15 RPM, 1500 RPD
- Implement client-side rate limiting
- Cache responses when possible

**API Key**:
- Obtain from: https://makersuite.google.com/app/apikey
- Store securely in app using Expo SecureStore

---

## 9. User Stories

1. **As a user**, I want to add items to my inventory after shopping, so I know what ingredients I have available.

2. **As a user**, I want to receive weekly reminders to update my inventory, so my ingredient list stays current.

3. **As a user**, I want to ask cooking questions and have answers saved, so I don't need to ask the same question twice.

4. **As a user**, I want to request a recipe using ingredients I have, so I don't waste food or make extra shopping trips.

5. **As a user**, I want to be notified if I'm missing key ingredients, so I can adjust my meal plans or get alternatives.

6. **As a user**, I want to save recipes I like, so I can easily make them again.

---

## 10. Success Metrics (Personal Use)

- Reduced food waste
- Faster meal planning
- Expanded cooking repertoire
- Less time searching for recipes online
- Better inventory awareness

---

## 11. Future Enhancements

1. Voice input for hands-free recipe following
2. Timer integration for cooking steps
3. Photo upload for recipe inspiration
4. Barcode scanning for quick inventory addition
5. Recipe scaling (adjust servings)
6. Shopping list auto-generation from recipes
7. Meal planning calendar
8. Export recipes to PDF/share with others

---

## 12. Implementation Notes for Cursor

### Recommended Project Structure
```
cooking-app/
├── src/
│   ├── components/
│   │   ├── inventory/
│   │   ├── assistant/
│   │   ├── recipes/
│   │   └── common/
│   ├── screens/
│   │   ├── InventoryScreen.js
│   │   ├── AssistantScreen.js
│   │   ├── RecipesScreen.js
│   │   └── SettingsScreen.js
│   ├── services/
│   │   ├── database.js
│   │   ├── gemini.js
│   │   └── notifications.js
│   ├── utils/
│   └── navigation/
├── assets/
└── App.js
```

### Development Phases

**Phase 1**: Database & Inventory (Week 1)
- Set up SQLite database
- Create inventory management screens
- Implement add/edit/delete functionality

**Phase 2**: AI Integration (Week 2)
- Integrate Gemini Flash API
- Implement Q&A feature
- Build recipe generation logic

**Phase 3**: Recipe Library (Week 3)
- Recipe saving functionality
- Recipe search and display
- Recipe detail view

**Phase 4**: Polish & Features (Week 4)
- Notifications
- Settings screen
- UI/UX refinements
- Testing

---

## Appendix A: Sample Gemini Prompts

### For Q&A:
```
You are a knowledgeable cooking assistant. Answer the following question concisely and practically:

Question: [user question]

Provide clear, actionable advice.
```

### For Recipe Generation:
```
You are a creative chef. Generate a recipe for [dish name] using the following ingredients:

Available Main Ingredients:
- [list of mains]

Available Supplementary Ingredients (spices, sauces, condiments):
- [list of supplementary items]

Requirements:
1. Only use ingredients from the lists above
2. If essential supplementary items are missing, list them separately under "Missing Items"
3. Provide exact quantities
4. Include prep time and cook time
5. Number all instruction steps

Format your response as JSON:
{
  "title": "Recipe name",
  "prepTime": "X minutes",
  "cookTime": "X minutes",
  "ingredients": [
    {"item": "ingredient name", "quantity": "amount"}
  ],
  "instructions": [
    "Step 1...",
    "Step 2..."
  ],
  "notes": "Any tips or variations",
  "missingItems": ["item1", "item2"]
}
```

---

**End of PRD**
