import Link from 'next/link';
import { profile } from '@/data/profile';

const navItems = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="group inline-flex items-center gap-3" aria-label="Go to homepage">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-line bg-sand text-sm font-bold text-ink shadow-soft transition group-hover:-translate-y-0.5">
            DR
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold text-sand">{profile.name}</span>
            <span className="block text-xs text-muted">Backend-focused Developer</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted transition hover:text-sand">
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-sand transition hover:border-brand hover:text-brand"
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}
