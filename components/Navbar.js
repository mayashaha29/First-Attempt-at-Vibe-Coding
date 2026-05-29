'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Feed' },
  { href: '/discover', label: 'Discover' },
  { href: '/library', label: 'My Library' },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="bg-brand-700 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-brand-100">
          📚 Shelfie
        </Link>
        <div className="flex gap-1">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                pathname === l.href
                  ? 'bg-brand-500 text-white'
                  : 'text-brand-100 hover:bg-brand-600'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
