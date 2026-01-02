'use server';

import { leadSchema } from '@/lib/validators';

export async function submitLead(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    monthlyBudget: formData.get('monthlyBudget'),
    focusArea: formData.get('focusArea')
  };

  const parseResult = leadSchema.safeParse(data);

  if (!parseResult.success) {
    return {
      success: false,
      errors: parseResult.error.flatten().fieldErrors
    };
  }

  // Placeholder for CRM integration or email notification.
  console.info('New Growth Audit Lead:', parseResult.data);

  return {
    success: true,
    message: 'Thanks! We will reach out within one business day.'
  };
}
