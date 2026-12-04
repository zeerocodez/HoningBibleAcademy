import { NextResponse } from 'next/server';
import { sendContactMessage } from '@/lib/email';

const SUBJECT_LABELS: Record<string, string> = {
  course_question: 'Course Question',
  technical_support: 'Technical Support',
  billing: 'Billing Inquiry',
  other: 'Other',
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const subject = SUBJECT_LABELS[body.subject as string] || 'Other';

    if (!name || !email || !message) {
      return new NextResponse('Please provide your name, email address and a message.', { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new NextResponse('Please provide a valid email address.', { status: 400 });
    }

    await sendContactMessage({ name, email, subject, message });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('CONTACT_ERROR', error);
    return new NextResponse(
      'Your message could not be sent right now. Please email us directly at support@honingbibleacademy.org.ng.',
      { status: 502 }
    );
  }
}
