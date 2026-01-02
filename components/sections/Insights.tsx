'use client';

import { MotionDiv } from '../motion/MotionDiv';

const insights = [
  {
    title: 'Meta Ads Frameworks That Scale Profitably',
    description:
      'Our creative lab process pairs motion hooks with offer sequencing to unlock algorithm efficiency and narrative control.',
    link: '#'
  },
  {
    title: 'Designing Search Funnels for B2B Revenue Teams',
    description:
      'Blend capture and create demand with keyword prioritization, conversion UX, and shared marketing + sales KPIs.',
    link: '#'
  },
  {
    title: 'Attribution That Earns Finance Buy-In',
    description:
      'Operationalize multi-touch modeling, incrementality testing, and executive scorecards for confident spend decisions.',
    link: '#'
  }
];

export const Insights = () => (
  <section className="container space-y-12 py-20 lg:py-28">
    <div className="text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Market intelligence to keep you ahead.
        </h2>
      </MotionDiv>
      <p className="mt-4 text-base text-neutral-300">
        We publish insights from hundreds of experiments, helping your team move
        fast and stay aligned.
      </p>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {insights.map((insight, index) => (
        <MotionDiv
          key={insight.title}
          className="flex h-full flex-col rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6 shadow-2xl shadow-black/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            Playbook
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            {insight.title}
          </h3>
          <p className="mt-3 flex-1 text-sm text-neutral-300">
            {insight.description}
          </p>
          <a
            href={insight.link}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-200 hover:text-primary-100"
          >
            Explore insights
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17.25 8.75V6a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 003.75 6v12a2.25 2.25 0 002.25 2.25h9A2.25 2.25 0 0017.25 18v-2.75M9 12h12m0 0l-3-3m3 3l-3 3"
              />
            </svg>
          </a>
        </MotionDiv>
      ))}
    </div>
  </section>
);
