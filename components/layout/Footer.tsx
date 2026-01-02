import Link from 'next/link';

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Approach' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#pricing', label: 'Retainers' },
  { href: '#contact', label: 'Book Audit' }
];

const socials = [
  { href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { href: 'https://www.twitter.com', label: 'Twitter' },
  { href: 'https://www.instagram.com', label: 'Instagram' }
];

export const Footer = () => (
  <footer className="border-t border-neutral-800/60 bg-neutral-950 py-10">
    <div className="container grid gap-8 lg:grid-cols-4">
      <div className="space-y-3">
        <p className="text-lg font-semibold text-white">
          Agentic Digital Marketing
        </p>
        <p className="text-sm text-neutral-400">
          Growth marketing partner for brands that refuse average performance.
          We align creative, channels, and analytics to maximize revenue.
        </p>
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Explore
        </p>
        <ul className="mt-4 space-y-2 text-sm text-neutral-300">
          {quickLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-primary-200">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Services
        </p>
        <ul className="mt-4 space-y-2 text-sm text-neutral-300">
          <li>Meta Ads & Creative Lab</li>
          <li>Google Ads & Search Strategy</li>
          <li>SEO & Experience Optimization</li>
          <li>Lifecycle Automation</li>
        </ul>
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Connect
        </p>
        <ul className="mt-4 space-y-2 text-sm text-neutral-300">
          {socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary-200"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="container mt-8 flex flex-col gap-2 border-t border-neutral-800/60 pt-6 text-xs text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Agentic Digital Marketing. All rights reserved.</p>
      <p>Data-driven growth for funded startups and enterprise challengers.</p>
    </div>
  </footer>
);
