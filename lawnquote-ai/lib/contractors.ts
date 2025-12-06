import { hashSync } from 'bcryptjs';
import { prisma } from './db';

const FALLBACK_CONTRACTOR_EMAIL = 'demo@lawnquote.ai';
const FALLBACK_PASSWORD = 'password123';

export async function getContractorProfileForUser(userId: string) {
  return prisma.contractorProfile.findUnique({
    where: { userId },
  });
}

export async function getActiveContractorProfile() {
  const existing = await prisma.contractorProfile.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (existing) {
    return existing;
  }

  const fallbackUser = await prisma.user.findUnique({
    where: { email: FALLBACK_CONTRACTOR_EMAIL },
    include: { contractor: true },
  });

  if (fallbackUser?.contractor) {
    return fallbackUser.contractor;
  }

  const hashedPassword = hashSync(FALLBACK_PASSWORD, 10);
  const created = await prisma.user.create({
    data: {
      email: FALLBACK_CONTRACTOR_EMAIL,
      hashedPassword,
      role: 'CONTRACTOR',
      contractor: {
        create: {
          businessName: 'Demo Landscaping',
          baseFee: 50,
          pricePerSqM: 2.5,
          difficultyMultiplierOvergrown: 1.35,
          difficultyMultiplierObstructed: 1.15,
        },
      },
    },
    include: { contractor: true },
  });

  if (!created.contractor) {
    throw new Error('Unable to create fallback contractor profile');
  }

  return created.contractor;
}
