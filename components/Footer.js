import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js.</p>
        <p>Backend-focused Full Stack Developer · Indonesia</p>
      </div>
    </footer>
  );
}
