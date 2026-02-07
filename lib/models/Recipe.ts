import mongoose, { Schema, Document } from 'mongoose';

interface Ingredient {
  item: string;
  quantity: string;
}

export interface IRecipe extends Document {
  name: string;
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  notes?: string;
  missingItems: string[];
  rating?: number;
  lastMadeAt?: Date;
  createdAt: Date;
}

const RecipeSchema = new Schema<IRecipe>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a recipe name'],
      trim: true,
    },
    ingredients: [
      {
        item: { type: String, required: true },
        quantity: { type: String, required: true },
      },
    ],
    instructions: {
      type: [String],
      required: [true, 'Please provide instructions'],
    },
    prepTime: {
      type: Number,
      required: true,
    },
    cookTime: {
      type: Number,
      required: true,
    },
    notes: {
      type: String,
    },
    missingItems: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    lastMadeAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index for text search
RecipeSchema.index({ name: 'text', 'ingredients.item': 'text' });

export default mongoose.models.Recipe ||
  mongoose.model<IRecipe>('Recipe', RecipeSchema);
