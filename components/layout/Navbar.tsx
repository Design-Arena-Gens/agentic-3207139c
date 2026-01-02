'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MotionDiv } from '../motion/MotionDiv';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Approach' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#performance', label: 'Performance' },
  { href: '#pricing', label: 'Retainers' },
  { href: '#contact', label: 'Consultation' }
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <MotionDiv
      className="sticky top-0 z-40 border-b border-neutral-800/60 bg-neutral-900/90 backdrop-blur-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="container flex items-center justify-between py-4">
        <Link
          href="#"
          className="text-lg font-semibold tracking-tight text-primary-200"
        >
          Agentic Digital Marketing
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-neutral-300 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-2 py-1 transition-colors duration-200 hover:text-primary-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-0.5 hover:bg-primary-400"
          >
            Book Growth Audit
          </Link>
        </div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg border border-neutral-700 p-2 text-neutral-200 transition-colors hover:border-primary-500 hover:text-primary-200 lg:hidden"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="border-t border-neutral-800/60 bg-neutral-900/95 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium text-neutral-300">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-1 transition-colors hover:bg-neutral-800 hover:text-primary-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-md bg-primary-500 px-4 py-2 text-center font-semibold text-white transition hover:bg-primary-400"
            >
              Book Growth Audit
            </Link>
          </div>
        </div>
      )}
    </MotionDiv>
  );
};
