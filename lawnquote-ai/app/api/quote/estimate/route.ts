import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateQuote } from '@/lib/quotes';

const requestSchema = z.object({
  postcode: z.string().min(3).max(10),
  contractorId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request payload.' },
        { status: 400 },
      );
    }

    const postcode = parsed.data.postcode.trim().toUpperCase();
    const quote = await generateQuote(postcode, parsed.data.contractorId);

    return NextResponse.json({ ...quote, postcode });
  } catch (error) {
    console.error('Failed to generate quote', error);
    return NextResponse.json(
      { error: 'Unable to estimate quote. Please try again.' },
      { status: 500 },
    );
  }
}
