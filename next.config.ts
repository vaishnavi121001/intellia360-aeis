import type { NextConfig } from 'next';

/**
 * Legacy /learn redirects.
 *
 * Before the catalogue restructure the learn routes were flat:
 *   /learn/{slug}             — module overview
 *   /learn/{slug}/simulate    — simulation
 *   /learn/{slug}/quiz        — quiz
 *
 * The new hierarchy is Level → Subject → Module:
 *   /learn/primary-2/mathematics/{slug}
 *   /learn/primary-2/mathematics/{slug}/simulate
 *   /learn/primary-2/mathematics/{slug}/quiz
 *   /learn/primary-2/english/{slug}
 *
 * These redirects keep old bookmarks working.
 */
const legacyMathsSlugs = [
  'place-value',
  'addition-subtraction',
  'multiplication-division',
  'shapes-geometry',
  'patterns-logic',
];

const legacyEnglishSlugs = [
  'reading-comprehension',
  'grammar',
  'listening-skills',
  'writing-skills',
  'speaking-skills',
];

type Redirect = { source: string; destination: string; permanent: boolean };

function buildRedirects(): Redirect[] {
  const out: Redirect[] = [];
  const add = (slug: string, subject: string) => {
    const base = `/learn/primary-2/${subject}/${slug}`;
    out.push({ source: `/learn/${slug}`, destination: base, permanent: true });
    out.push({ source: `/learn/${slug}/simulate`, destination: `${base}/simulate`, permanent: true });
    out.push({ source: `/learn/${slug}/quiz`, destination: `${base}/quiz`, permanent: true });
  };
  legacyMathsSlugs.forEach((s) => add(s, 'mathematics'));
  legacyEnglishSlugs.forEach((s) => add(s, 'english'));
  return out;
}

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
  async redirects() {
    return buildRedirects();
  },
};

export default nextConfig;
