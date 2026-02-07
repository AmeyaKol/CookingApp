import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';

export async function GET() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
    console.log('MONGODB_URI preview:', process.env.MONGODB_URI?.substring(0, 30) + '...');
    
    await dbConnect();
    
    return NextResponse.json({
      success: true,
      message: 'MongoDB connected successfully!',
      hasMongoUri: !!process.env.MONGODB_URI,
      hasGeminiKey: !!process.env.GEMINI_API_KEY,
    });
  } catch (error: any) {
    console.error('MongoDB connection error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to connect to MongoDB',
        details: error.toString(),
        hasMongoUri: !!process.env.MONGODB_URI,
      },
      { status: 500 }
    );
  }
}
