import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function generateOrderNumber(): Promise<string> {
  const year = new Date().getFullYear();
  try {
    const { data, error } = await supabase.rpc('generate_order_number');
    if (error || !data) {
      return `RRC-${year}-0001`;
    }
    return data;
  } catch {
    return `RRC-${year}-0001`;
  }
}

export async function generateInquiryNumber(): Promise<string> {
  const year = new Date().getFullYear();
  try {
    const { data, error } = await supabase.rpc('generate_inquiry_number');
    if (error || !data) {
      return `INQ-${year}-0001`;
    }
    return data;
  } catch {
    return `INQ-${year}-0001`;
  }
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}