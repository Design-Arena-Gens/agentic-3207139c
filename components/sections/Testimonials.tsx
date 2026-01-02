'use client';

import { testimonials } from '@/lib/offers';
import { MotionDiv } from '../motion/MotionDiv';

export const Testimonials = () => (
  <section className="container space-y-12 py-20 lg:py-28">
    <div className="text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Trusted by revenue-driven leaders.
        </h2>
      </MotionDiv>
      <p className="mt-4 text-base text-neutral-300">
        We partner closely with marketing, sales, and leadership teams to drive
        measurable outcomes that investors celebrate.
      </p>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <MotionDiv
          key={testimonial.name}
          className="rounded-3xl border border-neutral-800/80 bg-neutral-900/70 p-6 shadow-2xl shadow-black/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
        >
          <p className="text-sm text-neutral-200">&ldquo;{testimonial.quote}&rdquo;</p>
          <div className="mt-6">
            <p className="text-sm font-semibold text-white">
              {testimonial.name}
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              {testimonial.role}
            </p>
          </div>
        </MotionDiv>
      ))}
    </div>
  </section>
);
