import mongoose, { Schema, Document } from 'mongoose';

export interface IQAPair extends Document {
  question: string;
  answer: string;
  tags: string[];
  createdAt: Date;
}

const QAPairSchema = new Schema<IQAPair>(
  {
    question: {
      type: String,
      required: [true, 'Please provide a question'],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, 'Please provide an answer'],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for text search
QAPairSchema.index({ question: 'text', answer: 'text' });

export default mongoose.models.QAPair ||
  mongoose.model<IQAPair>('QAPair', QAPairSchema);
