'use client';

import { MotionDiv } from '../motion/MotionDiv';

const metrics = [
  {
    label: 'Cross-Channel ROAS',
    value: '3.8x',
    change: '+0.9 vs. last quarter',
    trend: 'up'
  },
  {
    label: 'Marketing-Sourced Pipeline',
    value: '$2.4M',
    change: '+$1.1M QoQ',
    trend: 'up'
  },
  {
    label: 'Cost per SQL',
    value: '$412',
    change: '-$148 QoQ',
    trend: 'down'
  },
  {
    label: 'Organic Sessions',
    value: '148K',
    change: '+42% YoY',
    trend: 'up'
  }
];

const auditHighlights = [
  'Real-time dashboards built in Looker Studio + Power BI',
  'Attribution models connecting ad spend to closed-won revenue',
  'Weekly executive recaps with growth levers and blockers',
  'Automated lead routing & sales alerts to compress response time'
];

export const Performance = () => (
  <section
    id="performance"
    className="container grid gap-10 py-20 lg:grid-cols-[1.4fr_1fr] lg:py-28"
  >
    <MotionDiv
      className="rounded-3xl border border-primary-500/40 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 shadow-2xl shadow-primary-500/20"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            Growth Intelligence Hub
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            Performance dashboard built for leadership clarity.
          </h3>
        </div>
        <span className="rounded-full bg-primary-500/20 px-3 py-1 text-xs font-semibold uppercase text-primary-100">
          Live
        </span>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-neutral-800/60 bg-neutral-900/60 p-4"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              {metric.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {metric.value}
            </p>
            <p
              className={`mt-1 text-xs ${
                metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {metric.change}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-neutral-800/60 bg-neutral-900/60 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Executive Signals
        </p>
        <ul className="mt-4 space-y-3 text-sm text-neutral-300">
          {auditHighlights.map((highlight) => (
            <li key={highlight}>• {highlight}</li>
          ))}
        </ul>
      </div>
    </MotionDiv>
    <MotionDiv
      className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
          Growth Audit Spotlight
        </p>
        <h3 className="mt-3 text-xl font-semibold text-white">
          Get an actionable growth plan in 5 business days.
        </h3>
        <p className="mt-4 text-sm text-neutral-300">
          We benchmark your current performance, surface the fastest
          opportunities to unlock revenue, and outline the systems required to
          sustain it.
        </p>
      </div>
      <div className="space-y-3 text-sm text-neutral-200">
        <p>What you&apos;ll receive:</p>
        <ul className="space-y-2">
          <li className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3">
            Channel-by-channel scorecard aligned to revenue goals
          </li>
          <li className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3">
            Forecast scenarios with budget recommendations
          </li>
          <li className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3">
            90-day sprint plan for paid, organic, and lifecycle plays
          </li>
        </ul>
      </div>
    </MotionDiv>
  </section>
);
