import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { hashSync } from 'bcryptjs';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  businessName: z.string().min(2),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });

    if (existing) {
      return NextResponse.json({ error: 'Email already registered.' }, { status: 409 });
    }

    const hashedPassword = hashSync(parsed.data.password, 10);

    await prisma.user.create({
      data: {
        email,
        hashedPassword,
        role: 'CONTRACTOR',
        contractor: {
          create: {
            businessName: parsed.data.businessName,
            baseFee: 45,
            pricePerSqM: 2.25,
            difficultyMultiplierOvergrown: 1.3,
            difficultyMultiplierObstructed: 1.15,
          },
        },
      },
    });

    return NextResponse.json({ message: 'Account created. You can now sign in.' });
  } catch (error) {
    console.error('Registration failed', error);
    return NextResponse.json(
      { error: 'Unable to create account right now.' },
      { status: 500 },
    );
  }
}
