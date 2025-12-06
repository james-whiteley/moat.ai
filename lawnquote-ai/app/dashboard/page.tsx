import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

const currency = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

export default async function DashboardPage() {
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

  if (!profile) {
    redirect('/dashboard/pricing');
  }

  const quotes = await prisma.quote.findMany({
    where: { contractorId: profile.id },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-gray-500">
            Contractor dashboard
          </p>
          <h1 className="text-3xl font-semibold text-gray-900">
            Welcome, {profile.businessName}
          </h1>
        </div>
        <Link
          href="/dashboard/pricing"
          className="inline-flex h-11 items-center rounded-md bg-gray-900 px-6 text-sm font-semibold text-white"
        >
          Update pricing
        </Link>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Recent quotes</h2>
        {quotes.length === 0 && (
          <p className="mt-4 text-sm text-gray-500">
            No quotes yet. Share the customer form to capture leads.
          </p>
        )}
        <ul className="mt-4 divide-y divide-gray-100">
          {quotes.map((quote) => (
            <li key={quote.id} className="py-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{quote.postcode}</p>
                <p className="text-sm text-gray-500">
                  {new Date(quote.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">{quote.lawnAreaSqM} m²</p>
                <p className="text-lg font-semibold text-lime-600">
                  {currency.format(quote.finalPrice)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
