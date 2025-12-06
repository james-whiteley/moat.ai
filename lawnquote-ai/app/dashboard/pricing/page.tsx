import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { PricingForm } from '@/components/PricingForm';

export default async function PricingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/quote');
  }

  if (session.user.role !== 'CONTRACTOR') {
    redirect('/');
  }

  const profile = await prisma.contractorProfile.findUnique({
    where: { userId: session.user.id },
  });

  const initialValues = {
    businessName: profile?.businessName ?? 'Your Lawn Co.',
    baseFee: String(profile?.baseFee ?? 45),
    pricePerSqM: String(profile?.pricePerSqM ?? 2.25),
    difficultyMultiplierOvergrown: String(
      profile?.difficultyMultiplierOvergrown ?? 1.3,
    ),
    difficultyMultiplierObstructed: String(
      profile?.difficultyMultiplierObstructed ?? 1.15,
    ),
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wider text-gray-500">
          Pricing rules
        </p>
        <h1 className="text-3xl font-semibold text-gray-900">
          Control your pricing strategy
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Set your base fee, per-square-meter rate, and multipliers for more
          complex jobs.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <PricingForm initialValues={initialValues} />
      </div>
    </section>
  );
}
