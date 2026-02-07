import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('Webhook received:', body);

    // Placeholder for SQL logic (messages table: source, tags, content)
    // DB: { source: 'WhatsApp', tags: 'Prospect', content: '...' }

    return NextResponse.json({ 
      status: 'success', 
      received: true,
      timestamp: new Date().toISOString() 
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ 
      status: 'error', 
      message: 'Invalid payload' 
    }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ status: 'Webhook Listener Active' });
}
