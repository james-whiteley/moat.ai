import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';

const pricingSchema = z.object({
  businessName: z.string().min(2),
  baseFee: z.coerce.number().min(0),
  pricePerSqM: z.coerce.number().min(0),
  difficultyMultiplierOvergrown: z.coerce.number().min(1),
  difficultyMultiplierObstructed: z.coerce.number().min(1),
});

async function requireContractor() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== 'CONTRACTOR') {
    return null;
  }
  return session.user.id;
}

export async function GET() {
  const userId = await requireContractor();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const profile = await prisma.contractorProfile.findUnique({
    where: { userId },
  });

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  return NextResponse.json({ profile });
}

export async function POST(request: Request) {
  const userId = await requireContractor();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = pricingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const profile = await prisma.contractorProfile.upsert({
    where: { userId },
    update: parsed.data,
    create: {
      user: { connect: { id: userId } },
      ...parsed.data,
    },
  });

  return NextResponse.json({ profile });
}
