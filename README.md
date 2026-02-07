# Cooking Assistant Web App

A mobile-first web application for personal cooking assistance with AI-powered recipe generation using Google Gemini Flash.

## Features

- **Inventory Management**: Track supplementary items (spices, sauces) and main ingredients with status tracking
- **AI Assistant**: 
  - Q&A mode for cooking questions with answer caching
  - Recipe generation based on available ingredients
- **Recipe Library**: Save and manage your favorite recipes
- **Mobile-First Design**: Optimized for mobile browsers with touch-friendly interface

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: MongoDB Atlas
- **AI**: Google Gemini Flash API
- **Deployment**: Render

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account
- Google Gemini API key

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd CookingApp
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/cooking-app?retryWrites=true&w=majority

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Getting MongoDB URI:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace `<password>` with your database password

#### Getting Gemini API Key:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the generated key

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (best viewed on mobile or with mobile device emulation).

## Deployment to Render

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your-github-repo-url
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: cooking-assistant (or your preferred name)
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variables:
   - Click "Environment" tab
   - Add `MONGODB_URI` with your MongoDB connection string
   - Add `GEMINI_API_KEY` with your Gemini API key

6. Click "Create Web Service"

### Step 3: Wait for Deployment

Render will:
- Install dependencies
- Build your Next.js app
- Deploy to a URL like `https://cooking-assistant.onrender.com`

## Usage

### Inventory Management
1. Navigate to "Inventory" tab
2. Switch between "Supplementary" (long-lasting items) and "Mains" (fresh ingredients)
3. Tap the + button to add items
4. Swipe or tap edit/delete icons to manage items
5. For mains, toggle between "available" and "used" status

### AI Assistant
1. Navigate to "Assistant" tab
2. Toggle between "Q&A" and "Recipe Generation" modes
3. **Q&A Mode**: Ask any cooking question - answers are cached to avoid re-asking
4. **Recipe Mode**: Request a recipe (e.g., "chicken pasta") - generates recipes using your available ingredients
5. Save recipes you like to your library

### Recipes
1. Navigate to "Recipes" tab
2. Browse saved recipes in a grid view
3. Tap any recipe to view full details
4. Check off ingredients as you prep
5. Mark recipes as "Made" to track cooking history

## Project Structure

```
CookingApp/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── inventory/        # Inventory CRUD endpoints
│   │   ├── recipes/          # Recipe CRUD endpoints
│   │   ├── qa/               # Q&A CRUD endpoints
│   │   └── gemini/           # Gemini AI integration
│   ├── inventory/            # Inventory page
│   ├── assistant/            # AI assistant page
│   ├── recipes/              # Recipes page and detail view
│   ├── settings/             # Settings page
│   └── layout.tsx            # Root layout with navigation
├── components/               # React components
│   ├── ui/                   # Reusable UI components
│   ├── inventory/            # Inventory-specific components
│   ├── assistant/            # Assistant-specific components
│   └── recipes/              # Recipe-specific components
├── lib/                      # Utilities and configurations
│   ├── mongodb.ts            # MongoDB connection
│   ├── gemini.ts             # Gemini API service
│   └── models/               # Mongoose schemas
└── public/                   # Static assets
```

## API Endpoints

### Inventory
- `GET /api/inventory/supplementary` - Get all supplementary items
- `POST /api/inventory/supplementary` - Create supplementary item
- `PUT /api/inventory/supplementary/[id]` - Update supplementary item
- `DELETE /api/inventory/supplementary/[id]` - Delete supplementary item
- `GET /api/inventory/mains` - Get all main items
- `POST /api/inventory/mains` - Create main item
- `PUT /api/inventory/mains/[id]` - Update main item
- `DELETE /api/inventory/mains/[id]` - Delete main item

### Recipes
- `GET /api/recipes` - Get all recipes
- `POST /api/recipes` - Create recipe
- `GET /api/recipes/[id]` - Get single recipe
- `PUT /api/recipes/[id]` - Update recipe
- `DELETE /api/recipes/[id]` - Delete recipe

### AI/Gemini
- `POST /api/gemini/ask` - Ask a cooking question (with caching)
- `POST /api/gemini/recipe` - Generate recipe based on inventory

### Q&A
- `GET /api/qa` - Get all Q&A pairs
- `POST /api/qa` - Create Q&A pair

## Database Models

### SupplementaryItem
- name, category, notes, createdAt

### MainItem
- name, category, quantity, status (available/used), expirationDate, createdAt

### QAPair
- question, answer, tags, createdAt

### Recipe
- name, ingredients[], instructions[], prepTime, cookTime, notes, missingItems[], rating, lastMadeAt, createdAt

## Rate Limiting

Gemini Flash API has a free tier limit of:
- 15 requests per minute
- 1500 requests per day

The app includes rate limiting in `/lib/gemini.ts` to prevent exceeding these limits.

## Troubleshooting

### MongoDB Connection Issues
- Ensure your IP address is whitelisted in MongoDB Atlas Network Access
- Verify the connection string format is correct
- Check that the database user has proper permissions

### Gemini API Errors
- Verify your API key is valid
- Check you haven't exceeded rate limits (15 RPM, 1500 RPD)
- Ensure you have internet connectivity

### Build Errors on Render
- Check that all environment variables are set correctly
- Verify Node.js version compatibility (18+)
- Review build logs in Render dashboard

## Future Enhancements

- MyFitnessPal integration for nutrition tracking
- Recipe ratings and favorites
- Shopping list generation
- Meal planning calendar
- Weekly inventory reminders (notifications)
- Recipe scaling (adjust servings)
- Photo attachments for recipes

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
