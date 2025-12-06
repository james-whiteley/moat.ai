import Link from 'next/link';
import { auth } from '@/lib/auth';
import { Button } from './Button';

export default async function Header() {
  const session = await auth();

  return (
    <header className="border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-lime-600">
          LawnQuote AI
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <Link href="/quote" className="hover:text-gray-900">
            Customer Quote
          </Link>
          <Link href="/dashboard" className="hover:text-gray-900">
            Dashboard
          </Link>
          <Link href="/dashboard/pricing" className="hover:text-gray-900">
            Pricing
          </Link>
          {session ? (
            <form action="/api/auth/signout" method="post">
              <Button type="submit" variant="ghost">
                Sign out
              </Button>
            </form>
          ) : (
            <Link href="/quote" className="text-gray-900">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
