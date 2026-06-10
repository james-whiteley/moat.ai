import Image from 'next/image';
import Link from 'next/link';
import { generateQuote } from '@/lib/quotes';

const currency = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

export default async function QuotePage({
  searchParams,
}: {
  searchParams: { postcode?: string };
}) {
  const postcode = searchParams.postcode?.toUpperCase() ?? '';
  const hasPostcode = Boolean(postcode);
  let quote: Awaited<ReturnType<typeof generateQuote>> | null = null;
  let error: string | null = null;

  if (hasPostcode) {
    try {
      quote = await generateQuote(postcode);
    } catch (err) {
      console.error(err);
      error = 'Unable to generate a quote right now.';
    }
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
          Customer quote
        </p>
        <h1 className="mt-2 text-3xl font-bold">Your instant estimate</h1>
        {!hasPostcode && (
          <p className="mt-4 text-gray-600">
            Enter a postcode on the home page to generate a quote.
          </p>
        )}
        {error && <p className="mt-4 text-red-500">{error}</p>}
        {quote && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Detected lawn area</p>
              <p className="text-4xl font-semibold text-gray-900">
                {quote.lawnAreaSqM} m²
              </p>
            </div>
            <div className="rounded-2xl bg-lime-50 p-4">
              <p className="text-sm text-gray-500">Estimated price</p>
              <p className="text-4xl font-semibold text-lime-600">
                {currency.format(quote.estimatedPrice)}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-100">
              <Image
                src={quote.imageUrl}
                alt="Satellite lawn preview"
                width={1024}
                height={512}
              />
            </div>
          </div>
        )}
      </div>
      <Link
        href="/"
        className="inline-flex h-11 items-center justify-center rounded-md bg-gray-900 px-6 text-sm font-semibold text-white"
      >
        Back to postcode search
      </Link>
    </section>
  );
}
