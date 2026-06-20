import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-card p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-sand">Page not found</h1>
        <p className="mt-4 text-muted">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-ink transition hover:bg-sand"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
