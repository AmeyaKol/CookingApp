import { NextResponse } from 'next/server';
import { askQuestion, calculateSimilarity } from '@/lib/gemini';
import dbConnect from '@/lib/mongodb';
import QAPair from '@/lib/models/QAPair';

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    if (!question) {
      return NextResponse.json(
        { success: false, error: 'Question is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Search for similar questions (>70% similarity)
    const existingQAs = await QAPair.find({});
    for (const qa of existingQAs) {
      const similarity = calculateSimilarity(question, qa.question);
      if (similarity > 0.7) {
        return NextResponse.json({
          success: true,
          data: {
            answer: qa.answer,
            cached: true,
            originalQuestion: qa.question,
          },
        });
      }
    }

    // No similar question found, ask Gemini
    const answer = await askQuestion(question);

    // Save the Q&A pair
    await QAPair.create({
      question,
      answer,
      tags: [],
    });

    return NextResponse.json({
      success: true,
      data: {
        answer,
        cached: false,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to process question' },
      { status: 500 }
    );
  }
}
