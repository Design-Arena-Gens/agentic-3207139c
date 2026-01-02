'use client';

import { MotionDiv } from '../motion/MotionDiv';

const steps = [
  {
    title: 'Diagnostic & Forecast',
    description:
      'Deep dive into funnel data, unit economics, and customer research to model revenue opportunities and CAC guardrails.',
    deliverables: [
      'Revenue & pipeline diagnostic',
      'Audience and creative intelligence report',
      '3-month growth roadmap with forecast scenarios'
    ]
  },
  {
    title: 'Launch & Iterate',
    description:
      'Deploy media, search, and CRO experiments with aggressive testing velocity. Align creative and offers to funnel stages.',
    deliverables: [
      'Campaign architecture + technical setup',
      'Agile creative testing sprints',
      'Weekly performance sync with prioritized actions'
    ]
  },
  {
    title: 'Scale & Compound',
    description:
      'Build durable systems for attribution, automation, and stakeholder enablement. Expand channels with confidence.',
    deliverables: [
      'Full-funnel analytics & executive dashboards',
      'Lifecycle automation playbooks',
      'Quarterly growth strategy workshops'
    ]
  }
];

export const Process = () => (
  <section id="process" className="container space-y-12 py-20 lg:py-28">
    <div className="text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          A revenue-obsessed operating system.
        </h2>
        <p className="mt-4 text-base text-neutral-300">
          A collaborative growth engine that keeps marketing, sales, and finance
          aligned around ROI.
        </p>
      </MotionDiv>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {steps.map((step, index) => (
        <MotionDiv
          key={step.title}
          className="relative rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
        >
          <span className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-500 text-sm font-semibold text-white shadow-lg shadow-primary-500/40">
            0{index + 1}
          </span>
          <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 text-sm text-neutral-300">{step.description}</p>
          <ul className="mt-6 space-y-3 text-sm text-neutral-200">
            {step.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3"
              >
                {item}
              </li>
            ))}
          </ul>
        </MotionDiv>
      ))}
    </div>
  </section>
);
