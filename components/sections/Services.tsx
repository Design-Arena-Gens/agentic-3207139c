'use client';

import { services } from '@/lib/offers';
import { MotionDiv } from '../motion/MotionDiv';

export const Services = () => (
  <section
    id="services"
    className="container space-y-12 py-20 lg:py-28"
  >
    <div className="space-y-4 text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Services engineered for scalable growth.
        </h2>
      </MotionDiv>
      <p className="mx-auto max-w-2xl text-base text-neutral-300">
        Every engagement is grounded in revenue accountability. We design
        channel strategies, experiences, and analytics infrastructure that
        compound ROI across the funnel.
      </p>
    </div>
    <div className="grid gap-10 lg:grid-cols-3">
      {services.map((service, index) => (
        <MotionDiv
          key={service.title}
          className="flex h-full flex-col rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6 shadow-2xl shadow-black/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-white">
              {service.title}
            </h3>
            <p className="text-sm uppercase tracking-[0.25em] text-primary-200">
              {service.subtitle}
            </p>
          </div>
          <p className="mt-4 text-sm text-neutral-300">{service.description}</p>
          <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-neutral-200">
            {service.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-xl border border-neutral-800/60 bg-neutral-900/60 p-3"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </MotionDiv>
      ))}
    </div>
  </section>
);
