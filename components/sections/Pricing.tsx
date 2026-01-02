'use client';

import { retainers } from '@/lib/offers';
import { MotionDiv } from '../motion/MotionDiv';

export const Pricing = () => (
  <section id="pricing" className="container space-y-12 py-20 lg:py-28">
    <div className="text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Retainers aligned to your growth stage.
        </h2>
      </MotionDiv>
      <p className="mt-4 text-base text-neutral-300">
        Every engagement includes senior strategists, channel specialists, and
        marketing analysts locked on your ROI targets.
      </p>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {retainers.map((plan, index) => (
        <MotionDiv
          key={plan.name}
          className="flex h-full flex-col rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6 shadow-2xl shadow-black/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
              {plan.name}
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              {plan.investment}
            </h3>
            <p className="mt-3 text-sm text-neutral-300">{plan.idealFor}</p>
          </div>
          <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-neutral-200">
            {plan.inclusions.map((inclusion) => (
              <li
                key={inclusion}
                className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3"
              >
                {inclusion}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center rounded-full border border-primary-500 px-4 py-2 text-sm font-semibold text-primary-200 transition hover:bg-primary-500 hover:text-white"
          >
            Review Engagement
          </a>
        </MotionDiv>
      ))}
    </div>
  </section>
);
