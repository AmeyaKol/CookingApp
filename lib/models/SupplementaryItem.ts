import mongoose, { Schema, Document } from 'mongoose';

export interface ISupplementaryItem extends Document {
  category: string;
  items: string; // Comma-separated list of items
  createdAt: Date;
  updatedAt: Date;
}

const SupplementaryItemSchema = new Schema<ISupplementaryItem>(
  {
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      unique: true,
      enum: ['sauces', 'oils', 'spices', 'pastes', 'powders', 'other'],
    },
    items: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.SupplementaryItem ||
  mongoose.model<ISupplementaryItem>('SupplementaryItem', SupplementaryItemSchema);
