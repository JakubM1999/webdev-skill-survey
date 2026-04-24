import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // In a real application, you would save this to a database
    console.log('Survey Submission received:', data);
    
    return NextResponse.json({ 
      message: 'Takk fyrir svarið! Upplýsingarnar hafa verið mótteknar.',
      success: true 
    });
  } catch (error) {
    console.error('Error processing submission:', error);
    return NextResponse.json(
      { message: 'Villa kom upp við að senda formið.', success: false },
      { status: 400 }
    );
  }
}
