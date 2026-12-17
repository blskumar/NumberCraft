import Link from 'next/link';

/** Replaces the framework 404, which had no way home and used inline styles the CSP blocks. */
export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-6 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold text-[#1C232B]">Page not found</h1>
      <p className="mt-3 text-sm text-[#46515E]">There is nothing at this address.</p>
      <Link
        href="/"
        className="btn-cobalt mt-6 inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-semibold"
      >
        Back to Games
      </Link>
    </main>
  );
}
