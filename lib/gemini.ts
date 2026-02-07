import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY!;

if (!GEMINI_API_KEY) {
  throw new Error('Please define the GEMINI_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Rate limiter: 15 requests per minute
const rateLimiter = {
  requests: [] as number[],
  maxRequests: 15,
  windowMs: 60000, // 1 minute

  async checkLimit(): Promise<void> {
    const now = Date.now();
    // Remove requests older than the window
    this.requests = this.requests.filter((time) => now - time < this.windowMs);

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.windowMs - (now - oldestRequest);
      throw new Error(`Rate limit exceeded. Please wait ${Math.ceil(waitTime / 1000)} seconds.`);
    }

    this.requests.push(now);
  },
};

export async function askQuestion(question: string): Promise<string> {
  await rateLimiter.checkLimit();

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `You are a knowledgeable cooking assistant. Answer the following question concisely and practically:

${question}

Provide clear, actionable advice.`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

interface RecipeResponse {
  title: string;
  prepTime: string;
  cookTime: string;
  ingredients: { item: string; quantity: string }[];
  instructions: string[];
  notes: string;
  missingItems: string[];
}

export async function generateRecipe(
  dishName: string,
  availableMains: string[],
  availableSupplementary: string[]
): Promise<RecipeResponse> {
  await rateLimiter.checkLimit();

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `You are a creative chef. Generate a recipe for ${dishName} using the following ingredients:

Available Main Ingredients:
${availableMains.map((item) => `- ${item}`).join('\n')}

Available Supplementary Ingredients (spices, sauces, condiments):
${availableSupplementary.map((item) => `- ${item}`).join('\n')}

Requirements:
1. Only use ingredients from the lists above
2. If essential supplementary items are missing, list them separately under "missingItems"
3. Provide exact quantities
4. Include prep time and cook time in minutes (as strings like "15 minutes")
5. Number all instruction steps

Format your response ONLY as valid JSON in exactly this format:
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
}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Parse JSON from response (handle markdown code blocks)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }

  throw new Error('Failed to parse recipe response');
}

// Utility function to check similarity between questions (simple implementation)
export function calculateSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();

  if (s1 === s2) return 1;

  const words1 = new Set(s1.split(/\s+/));
  const words2 = new Set(s2.split(/\s+/));

  const intersection = new Set([...words1].filter((x) => words2.has(x)));
  const union = new Set([...words1, ...words2]);

  return intersection.size / union.size;
}
