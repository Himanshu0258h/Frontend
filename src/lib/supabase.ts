import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company?: string;
  project_type: string;
  budget?: string;
  message: string;
  created_at: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  created_at: string;
}

// Contact form submission
export const submitContactForm = async (data: Omit<ContactSubmission, 'id' | 'created_at'>) => {
  const { data: result, error } = await supabase
    .from('contact_submissions')
    .insert([data])
    .select()
    .single();
  
  if (error) throw error;
  return result;
};

// Newsletter subscription
export const subscribeToNewsletter = async (email: string) => {
  const { data: result, error } = await supabase
    .from('newsletter_subscriptions')
    .insert([{ email }])
    .select()
    .single();
  
  if (error) throw error;
  return result;
};