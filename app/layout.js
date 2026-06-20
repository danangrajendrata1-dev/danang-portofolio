import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { profile } from '@/data/profile';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://danang-portfolio.vercel.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Backend-focused Full Stack Developer`,
    template: `%s | ${profile.name}`
  },
  description: profile.headline,
  keywords: [
    'Danang Putra Pradana',
    'Backend Developer',
    'Full Stack Developer',
    'FastAPI Developer',
    'PostgreSQL',
    'Next.js',
    'ERP Workflow',
    'AI Agent Workspace'
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} — Backend-focused Full Stack Developer`,
    description: profile.headline,
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    type: 'website',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — Backend-focused Full Stack Developer`,
    description: profile.headline
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    url: siteUrl,
    sameAs: [profile.linkedin, profile.github]
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
