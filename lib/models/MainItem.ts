import mongoose, { Schema, Document } from 'mongoose';

export interface IMainItem extends Document {
  name: string;
  category: string;
  quantity?: string;
  status: 'available' | 'used';
  expirationDate?: Date;
  createdAt: Date;
}

const MainItemSchema = new Schema<IMainItem>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['protein', 'grain', 'vegetable', 'dairy', 'fruit', 'other'],
      default: 'other',
    },
    quantity: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['available', 'used'],
      default: 'available',
    },
    expirationDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.MainItem ||
  mongoose.model<IMainItem>('MainItem', MainItemSchema);
