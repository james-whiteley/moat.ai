import { ContractorLogin } from '@/components/ContractorLogin';
import { ContractorSignup } from '@/components/ContractorSignup';
import { PostcodeForm } from '@/components/PostcodeForm';

export default function Home() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-lime-600">
          Customers
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
          Get a lawn quote in seconds.
        </h1>
        <p className="mt-4 text-base text-gray-600">
          LawnQuote AI pulls satellite imagery, detects lawn boundaries, and
          applies contractor pricing rules to give you an instant estimate.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-lime-200 bg-lime-50/70 p-6">
          <PostcodeForm />
        </div>
      </section>

      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
            Contractor login
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Access your dashboard</h2>
          <ContractorLogin />
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
            New contractor
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Claim your free account</h2>
          <ContractorSignup />
          <p className="mt-3 text-sm text-gray-500">
            We create default pricing that you can fine-tune in your dashboard.
          </p>
        </div>
      </section>
    </div>
  );
}
