'use client';

import { caseStudies } from '@/lib/offers';
import { MotionDiv } from '../motion/MotionDiv';

export const CaseStudies = () => (
  <section id="case-studies" className="container space-y-12 py-20 lg:py-28">
    <div className="flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:text-left">
      <div className="space-y-2">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Proven impact across SaaS, DTC, and B2B.
          </h2>
        </MotionDiv>
        <p className="text-base text-neutral-300">
          We plug into growth teams, dismantle bottlenecks, and exceed revenue
          targets with ruthless accountability.
        </p>
      </div>
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
          Average 3.6x blended ROI
        </p>
      </MotionDiv>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {caseStudies.map((study, index) => (
        <MotionDiv
          key={study.client}
          className="flex h-full flex-col rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6 shadow-2xl shadow-black/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
              {study.metric} headline
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white">
              {study.client}
            </h3>
            <p className="mt-3 text-sm text-neutral-300">{study.summary}</p>
          </div>
          <div className="mt-6 grid gap-3 text-sm text-neutral-200">
            {study.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-neutral-800/60 bg-neutral-900/60 p-3"
              >
                <p className="text-neutral-400">{stat.label}</p>
                <p className="text-lg font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </MotionDiv>
      ))}
    </div>
  </section>
);
