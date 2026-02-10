import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold mb-4">404</h1>
        <p className="font-body text-xl text-slate-mid mb-8">
          Page not found. The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block bg-burnt-sienna text-white font-body font-semibold px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
