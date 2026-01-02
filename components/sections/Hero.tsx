'use client';

import Link from 'next/link';
import { MotionDiv } from '../motion/MotionDiv';

export const Hero = () => (
  <section className="container flex flex-col-reverse items-center gap-12 py-20 lg:flex-row lg:py-28">
    <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
          Digital Growth Partner
        </span>
      </MotionDiv>
      <MotionDiv
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7 }}
      >
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Growth Marketing engineered for measurable ROI.
        </h1>
        <p className="text-lg text-neutral-300 sm:text-xl">
          We combine performance media, SEO, and creative optimization to help
          ambitious brands scale profitably across Meta, Google, and the full
          funnel. Every campaign is designed to hit aggressive revenue, ROAS,
          and CAC targets.
        </p>
      </MotionDiv>
      <MotionDiv
        className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        <Link
          href="#contact"
          className="w-full rounded-full bg-primary-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:-translate-y-1 hover:bg-primary-400 sm:w-auto"
        >
          Request Growth Plan
        </Link>
        <Link
          href="#case-studies"
          className="w-full rounded-full border border-neutral-700 px-6 py-3 text-center text-sm font-semibold text-neutral-200 transition hover:border-primary-400 hover:text-primary-200 sm:w-auto"
        >
          See Client Results
        </Link>
      </MotionDiv>
      <MotionDiv
        className="grid gap-6 sm:grid-cols-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        {[
          { metric: '3.6x', label: 'Average Paid Media ROAS' },
          { metric: '-28%', label: 'Average CAC Reduction' },
          { metric: '+212%', label: 'Average Qualified Pipeline Growth' }
        ].map((item) => (
          <div
            key={item.metric}
            className="rounded-2xl border border-neutral-800/60 bg-neutral-900/70 p-4 text-left shadow-xl shadow-black/10"
          >
            <p className="text-2xl font-semibold text-primary-100">
              {item.metric}
            </p>
            <p className="text-xs uppercase tracking-wide text-neutral-400">
              {item.label}
            </p>
          </div>
        ))}
      </MotionDiv>
    </div>
    <MotionDiv
      className="relative w-full max-w-xl lg:w-1/2"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15, duration: 0.7 }}
    >
      <div className="relative rounded-[32px] border border-primary-500/40 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 p-1 shadow-2xl shadow-primary-500/20">
        <div className="rounded-[28px] bg-neutral-950 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Revenue Control Center
          </p>
          <div className="mt-6 grid gap-6">
            <div className="rounded-2xl border border-neutral-800/70 bg-neutral-900/80 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-400">
                Forecasted Revenue
              </p>
              <p className="mt-2 text-3xl font-semibold text-primary-200">
                $4.8M
              </p>
              <p className="mt-1 text-xs text-green-400">+38% vs. last 90 days</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-neutral-800/70 bg-neutral-900/80 p-5">
                <p className="text-xs font-semibold uppercase text-neutral-400">
                  Paid Media Efficiency
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">4.2x</p>
                <p className="mt-1 text-xs text-green-400">+0.7 ROAS delta</p>
              </div>
              <div className="rounded-2xl border border-neutral-800/70 bg-neutral-900/80 p-5">
                <p className="text-xs font-semibold uppercase text-neutral-400">
                  SQL Win Rate
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">27%</p>
                <p className="mt-1 text-xs text-green-400">+8 pts</p>
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-800/70 bg-neutral-900/80 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-400">
                Funnel Highlights
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300">
                <li>• Paid social leads converting 3.1x better after creative refresh</li>
                <li>• SEO flywheel adding 14.2k monthly organic sessions</li>
                <li>• Automated lead routing reduced response time to 5 mins</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -left-10 -top-10 hidden h-32 w-32 rounded-full bg-primary-500/30 blur-3xl lg:block" />
    </MotionDiv>
  </section>
);
