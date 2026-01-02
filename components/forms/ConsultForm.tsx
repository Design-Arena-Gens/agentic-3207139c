'use client';

import { useState, useTransition } from 'react';
import { submitLead } from '@/app/actions/lead';

type FormErrors = Record<string, string[] | undefined>;

export const ConsultForm = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-4 rounded-3xl border border-neutral-800/80 bg-neutral-900/80 p-6 shadow-2xl shadow-black/20 lg:p-10"
      action={(formData) => {
        setMessage(null);
        setErrors({});
        startTransition(async () => {
          const result = await submitLead(formData);
          if (!result.success) {
            setErrors(result.errors ?? {});
            return;
          }
          setMessage(result.message ?? null);
        });
      }}
    >
      <div className="grid gap-3 text-sm text-neutral-200 lg:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-xs uppercase tracking-[0.3em]">
            Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Jordan Smith"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            required
          />
          {errors.name && (
            <p className="text-xs text-red-400">{errors.name[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs uppercase tracking-[0.3em]">
            Work Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="jordan@brand.com"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            required
          />
          {errors.email && (
            <p className="text-xs text-red-400">{errors.email[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="company"
            className="text-xs uppercase tracking-[0.3em]"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            placeholder="Acme Co."
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            required
          />
          {errors.company && (
            <p className="text-xs text-red-400">{errors.company[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="monthlyBudget"
            className="text-xs uppercase tracking-[0.3em]"
          >
            Monthly Ad Budget
          </label>
          <select
            id="monthlyBudget"
            name="monthlyBudget"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select range
            </option>
            <option value="under-25k">Under $25k</option>
            <option value="25k-75k">$25k - $75k</option>
            <option value="75k-150k">$75k - $150k</option>
            <option value="150k-plus">$150k+</option>
          </select>
          {errors.monthlyBudget && (
            <p className="text-xs text-red-400">{errors.monthlyBudget[0]}</p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 text-sm text-neutral-200">
        <label htmlFor="focusArea" className="text-xs uppercase tracking-[0.3em]">
          Primary Growth Focus
        </label>
        <textarea
          id="focusArea"
          name="focusArea"
          placeholder="Outline your objectives, current challenges, and success metrics."
          className="min-h-[120px] rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-3 text-neutral-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          required
        />
        {errors.focusArea && (
          <p className="text-xs text-red-400">{errors.focusArea[0]}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="mt-4 inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? 'Submitting...' : 'Book Strategy Call'}
      </button>
      {message && (
        <p className="text-sm font-medium text-green-400">{message}</p>
      )}
    </form>
  );
};
