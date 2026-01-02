'use client';

import { ConsultForm } from '@/components/forms/ConsultForm';
import { MotionDiv } from '../motion/MotionDiv';

const commitments = [
  'Strategies built on revenue, not vanity metrics.',
  'Transparent communication — weekly performance notes.',
  'Instruments and automation that keep momentum compounding.'
];

export const Contact = () => (
  <section
    id="contact"
    className="container grid gap-10 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28"
  >
    <MotionDiv
      className="space-y-6"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
        Let&apos;s build your growth plan
      </span>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">
        Request a revenue-focused strategy session.
      </h2>
      <p className="text-base text-neutral-300">
        Share your growth targets and obstacles. We&apos;ll come prepared with
        a benchmark report, opportunity analysis, and the roadmap to hit your
        next milestone.
      </p>
      <div className="space-y-3 text-sm text-neutral-200">
        {commitments.map((item) => (
          <div
            key={item}
            className="flex items-start gap-3 rounded-2xl border border-neutral-800/60 bg-neutral-900/60 p-4"
          >
            <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
            <p>{item}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-neutral-800/60 bg-neutral-900/60 p-5 text-sm text-neutral-300">
        <p className="font-medium text-white">Next Steps:</p>
        <p className="mt-2">
          We respond within one business day. If there&apos;s a fit, we start
          with a 30-minute strategy call, followed by a tailored proposal and
          90-day plan.
        </p>
      </div>
    </MotionDiv>
    <MotionDiv
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <ConsultForm />
    </MotionDiv>
  </section>
);
