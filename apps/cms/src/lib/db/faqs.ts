import { SupabaseClient } from '@supabase/supabase-js'
import { FAQ } from '../types'

export async function listFAQs(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('faqs').select('*')
        .order('sort_order', { ascending: true })
    return { data: data as FAQ[], error }
}

export async function getFAQById(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .eq('id', id)
        .single()
    return { data: data as FAQ | null, error }
}

export async function createFAQ(supabase: SupabaseClient, input: Omit<FAQ, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
        .from('faqs')
        .insert(input)
        .select()
        .single()
    return { data: data as FAQ | null, error }
}

export async function updateFAQ( supabase: SupabaseClient, id: string, input: Partial<Omit<FAQ, 'id' | 'created_at' | 'updated_at'>>) {
    const { data, error } = await supabase
        .from('faqs')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as FAQ | null, error }
}

export async function deleteFAQ(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('faqs')
        .delete()
        .eq('id', id)
    return { error }
}
