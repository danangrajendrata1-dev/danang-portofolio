export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://danang-portfolio.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
