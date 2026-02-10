import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/" className={`${playfair.className} text-xl font-bold tracking-tight text-stone-900`}>
          PUJAN's Blog
        </Link>
        <nav className="flex gap-6">
          <Link href="/blog" className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900">
            Blog
          </Link>
          <Link href="/about" className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
