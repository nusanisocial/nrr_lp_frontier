import { supabase } from '../lib/supabase';
import { ContactFormData } from '../types/vehicle';

export async function submitContactForm(data: ContactFormData): Promise<void> {
  const { error } = await supabase
    .from('contact_leads')
    .insert([
      {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        message: data.message,
        interested_trim: data.interestedTrim || null,
        request_type: data.requestType,
        status: 'new',
      },
    ]);

  if (error) {
    console.error('Error submitting contact form:', error);
    throw new Error('Failed to submit contact form');
  }
}
