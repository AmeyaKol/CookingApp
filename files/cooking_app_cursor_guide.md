# Cooking App - Cursor Implementation Guide

## Quick Start Setup

### 1. Initialize Project

```bash
# Create new Expo project
npx create-expo-app cooking-app
cd cooking-app

# Install dependencies
npx expo install expo-sqlite expo-notifications expo-secure-store
npm install @google/generative-ai
npm install @react-navigation/native @react-navigation/bottom-tabs
npm install react-native-paper
npx expo install react-native-safe-area-context react-native-screens
```

### 2. Get Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key (keep it safe!)
4. You'll add this in the Settings screen when app runs

### 3. Project Structure

Create this folder structure:

```
cooking-app/
├── App.js
├── src/
│   ├── components/
│   │   ├── inventory/
│   │   │   ├── ItemList.js
│   │   │   ├── AddItemModal.js
│   │   │   └── ItemCard.js
│   │   ├── assistant/
│   │   │   ├── ChatMessage.js
│   │   │   ├── InputBox.js
│   │   │   └── ModeToggle.js
│   │   ├── recipes/
│   │   │   ├── RecipeCard.js
│   │   │   ├── RecipeDetail.js
│   │   │   └── IngredientsSection.js
│   │   └── common/
│   │       ├── SearchBar.js
│   │       └── LoadingSpinner.js
│   ├── screens/
│   │   ├── InventoryScreen.js
│   │   ├── AssistantScreen.js
│   │   ├── RecipesScreen.js
│   │   └── SettingsScreen.js
│   ├── services/
│   │   ├── database.js
│   │   ├── geminiService.js
│   │   └── notificationService.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── helpers.js
│   └── navigation/
│       └── AppNavigator.js
└── assets/
```

---

## Implementation Checklist

### Phase 1: Database Setup (Priority 1)

- [ ] **Create database.js service**
  - [ ] Initialize SQLite database
  - [ ] Create tables (supplementary_items, main_items, qa_pairs, recipes, app_settings)
  - [ ] Write CRUD methods for each table
  - [ ] Add seed data function (optional)

**Key Code Snippet**:
```javascript
// src/services/database.js
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('cooking_app.db');

export const initDatabase = () => {
  db.transaction(tx => {
    // Create supplementary_items table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS supplementary_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT,
        date_added TEXT,
        notes TEXT
      );`
    );
    
    // Create main_items table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS main_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT,
        quantity TEXT,
        date_added TEXT,
        status TEXT DEFAULT 'available',
        expiration_date TEXT
      );`
    );
    
    // Create qa_pairs table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS qa_pairs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        date_asked TEXT,
        tags TEXT
      );`
    );
    
    // Create recipes table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        ingredients TEXT,
        instructions TEXT,
        prep_time INTEGER,
        cook_time INTEGER,
        notes TEXT,
        date_created TEXT,
        date_last_made TEXT,
        rating INTEGER
      );`
    );
    
    // Create app_settings table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS app_settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT UNIQUE NOT NULL,
        value TEXT
      );`
    );
  });
};

export const addSupplementaryItem = (name, category, notes) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO supplementary_items (name, category, date_added, notes) VALUES (?, ?, ?, ?)',
        [name, category, new Date().toISOString(), notes],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const getSupplementaryItems = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM supplementary_items ORDER BY category, name',
        [],
        (_, { rows }) => resolve(rows._array),
        (_, error) => reject(error)
      );
    });
  });
};

// Similar methods for main_items, qa_pairs, recipes...
```

### Phase 2: Navigation Setup (Priority 1)

- [ ] **Create AppNavigator.js**
  - [ ] Set up Bottom Tab Navigator
  - [ ] Add Inventory, Assistant, Recipes, Settings tabs
  - [ ] Configure icons and labels

**Key Code Snippet**:
```javascript
// src/navigation/AppNavigator.js
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import InventoryScreen from '../screens/InventoryScreen';
import AssistantScreen from '../screens/AssistantScreen';
import RecipesScreen from '../screens/RecipesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: 'gray',
        }}
      >
        <Tab.Screen
          name="Inventory"
          component={InventoryScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="fridge" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Assistant"
          component={AssistantScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="robot" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Recipes"
          component={RecipesScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="book-open-variant" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="cog" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

### Phase 3: Inventory Screen (Priority 1)

- [ ] **Build InventoryScreen.js**
  - [ ] Create two tabs (Supplementary & Mains)
  - [ ] Add floating action button for adding items
  - [ ] Display items in categorized lists
  - [ ] Implement swipe-to-delete or edit

- [ ] **Build AddItemModal.js**
  - [ ] Input fields: name, category, notes
  - [ ] Different fields for supplementary vs mains
  - [ ] Validation

- [ ] **Build ItemCard.js**
  - [ ] Display item details
  - [ ] Status indicator (for mains)
  - [ ] Edit/delete actions

### Phase 4: Gemini Service (Priority 2)

- [ ] **Create geminiService.js**
  - [ ] Initialize Gemini client
  - [ ] Implement rate limiting
  - [ ] Create prompt templates
  - [ ] Parse responses

**Key Code Snippet**:
```javascript
// src/services/geminiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as SecureStore from 'expo-secure-store';

let genAI = null;

export const initGemini = async () => {
  const apiKey = await SecureStore.getItemAsync('gemini_api_key');
  if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
  }
};

export const saveApiKey = async (key) => {
  await SecureStore.setItemAsync('gemini_api_key', key);
  genAI = new GoogleGenerativeAI(key);
};

export const askQuestion = async (question) => {
  if (!genAI) throw new Error('Gemini not initialized');
  
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  const prompt = `You are a knowledgeable cooking assistant. Answer concisely:\n\n${question}`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

export const generateRecipe = async (dishName, availableMains, availableSupplementary) => {
  if (!genAI) throw new Error('Gemini not initialized');
  
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  
  const prompt = `You are a creative chef. Generate a recipe for ${dishName} using these ingredients:

Available Main Ingredients:
${availableMains.map(item => `- ${item.name}`).join('\n')}

Available Supplementary Ingredients:
${availableSupplementary.map(item => `- ${item.name}`).join('\n')}

Rules:
1. Only use ingredients from the lists above
2. If essential items are missing, list them under "missingItems"
3. Provide exact quantities
4. Include prep and cook time

Respond ONLY with valid JSON in this format:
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
  "notes": "Tips or variations",
  "missingItems": ["item1", "item2"]
}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error('Failed to parse recipe response');
};
```

### Phase 5: Assistant Screen (Priority 2)

- [ ] **Build AssistantScreen.js**
  - [ ] Chat interface
  - [ ] Mode toggle (Q&A vs Recipe Generation)
  - [ ] Message history
  - [ ] Input field with send button

- [ ] **Implement Q&A flow**
  - [ ] Search existing Q&As first
  - [ ] Call Gemini if no match
  - [ ] Save new Q&As

- [ ] **Implement Recipe Generation flow**
  - [ ] Parse user request
  - [ ] Fetch inventory from DB
  - [ ] Validate required mains
  - [ ] Call Gemini with context
  - [ ] Display formatted recipe
  - [ ] Save option

### Phase 6: Recipes Screen (Priority 2)

- [ ] **Build RecipesScreen.js**
  - [ ] Grid/list view of saved recipes
  - [ ] Search functionality
  - [ ] Tap to view detail

- [ ] **Build RecipeDetail.js**
  - [ ] Display full recipe
  - [ ] Sections: ingredients, instructions, notes
  - [ ] Edit/delete options
  - [ ] "Made this" button (updates date_last_made)

### Phase 7: Settings & Notifications (Priority 3)

- [ ] **Build SettingsScreen.js**
  - [ ] API key input/management
  - [ ] Notification preferences
  - [ ] Data export/clear

- [ ] **Create notificationService.js**
  - [ ] Request permissions
  - [ ] Schedule weekly reminder
  - [ ] Handle notification tap

**Key Code Snippet**:
```javascript
// src/services/notificationService.js
import * as Notifications from 'expo-notifications';

export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const scheduleWeeklyReminder = async (dayOfWeek, hour, minute) => {
  // dayOfWeek: 0 (Sunday) to 6 (Saturday)
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Update Your Inventory! 🍳",
      body: "Tap to refresh your available ingredients",
    },
    trigger: {
      weekday: dayOfWeek + 1, // Expo uses 1-7
      hour: hour,
      minute: minute,
      repeats: true,
    },
  });
};

export const cancelAllNotifications = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
```

### Phase 8: Polish & Testing (Priority 3)

- [ ] Add loading states
- [ ] Add error handling
- [ ] Improve UI/UX
- [ ] Test on device
- [ ] Add app icon and splash screen

---

## Sample Prompts for Cursor

### 1. Create Database Service
```
Create a complete database service file in src/services/database.js using expo-sqlite. 
The database should have these tables:
- supplementary_items (id, name, category, date_added, notes)
- main_items (id, name, category, quantity, date_added, status, expiration_date)
- qa_pairs (id, question, answer, date_asked, tags)
- recipes (id, name, ingredients, instructions, prep_time, cook_time, notes, date_created, date_last_made, rating)
- app_settings (id, key, value)

Include CRUD methods for each table with Promise-based returns.
```

### 2. Create Inventory Screen
```
Create InventoryScreen.js using react-native-paper and react-native-tab-view. 
It should have:
- Two tabs: "Supplementary" and "Mains"
- A floating action button to add items
- List view with search functionality
- Each item should be a card showing name, category, and status
- Swipe-to-delete functionality
- Pull-to-refresh
Load items from the database service on mount.
```

### 3. Create Gemini Service
```
Create src/services/geminiService.js using @google/generative-ai package.
Include these functions:
- initGemini() - initialize with API key from expo-secure-store
- saveApiKey(key) - save API key securely
- askQuestion(question) - send question to Gemini Flash, return answer
- generateRecipe(dishName, mains[], supplementary[]) - generate recipe JSON

Add rate limiting (max 15 requests per minute).
Handle errors gracefully.
```

### 4. Create Assistant Screen with Chat
```
Create AssistantScreen.js with a chat interface using react-native-gifted-chat or custom chat.
Features needed:
- Display message history
- Input box at bottom
- Mode toggle button (Q&A vs Recipe Generation)
- When user sends message in Q&A mode: search existing qa_pairs first, if no match call Gemini
- When in Recipe mode: fetch inventory, validate mains, call generateRecipe
- Show loading indicator during API calls
- Save responses to database
```

### 5. Create Recipe Detail Component
```
Create RecipeDetail.js component that displays a full recipe.
Props: recipe object with {name, ingredients[], instructions[], prep_time, cook_time, notes}
Layout should have:
- Recipe title as header
- Prep/cook time badges
- Ingredients section (list with checkboxes)
- Instructions section (numbered steps)
- Notes section
- "Mark as Made" button
- Share/Export button (optional)
Use react-native-paper for styling.
```

---

## Testing on Your Phone

### Android
```bash
# Install Expo Go app from Play Store
# Then run:
npx expo start
# Scan QR code with Expo Go
```

### iOS
```bash
# Install Expo Go app from App Store
# Then run:
npx expo start
# Scan QR code with Camera app
```

---

## Common Issues & Solutions

### Issue: SQLite not working
**Solution**: Make sure you installed with `npx expo install expo-sqlite` (not npm install)

### Issue: Gemini API errors
**Solution**: 
- Check API key is valid
- Verify rate limits (15 RPM, 1500 RPD)
- Check internet connection
- Log the full error response

### Issue: Notifications not appearing
**Solution**:
- Request permissions properly
- Test on physical device (not always reliable on simulator)
- Check notification settings in device settings

### Issue: JSON parsing from Gemini fails
**Solution**:
- Add better prompt engineering to ensure JSON output
- Use try-catch with fallback parsing
- Log the raw response to debug

---

## Environment Variables Setup

Create `.env` file in root:
```
GEMINI_API_KEY=your_api_key_here
```

Then use `expo-constants` to access:
```javascript
import Constants from 'expo-constants';
const apiKey = Constants.expoConfig.extra.geminiApiKey;
```

Or just use the Settings screen to input the key (recommended for personal use).

---

## Next Steps After MVP

1. **Add recipe ratings** - Star rating system
2. **Implement shopping list** - Generate from recipe ingredients
3. **Add voice input** - Hands-free cooking assistance
4. **Recipe scaling** - Adjust servings automatically
5. **Photo attachments** - Add photos to recipes
6. **MyFitnessPal integration** - Macro tracking

---

## Useful Resources

- Expo Docs: https://docs.expo.dev/
- React Navigation: https://reactnavigation.org/
- Gemini API: https://ai.google.dev/docs
- React Native Paper: https://callstack.github.io/react-native-paper/

---

**Good luck building your cooking app! 🍳👨‍🍳**
