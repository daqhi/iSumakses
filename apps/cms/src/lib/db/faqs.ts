import { SupabaseClient } from '@supabase/supabase-js'
import { FAQ } from '../types'
import { shiftSortOrders, collapseSortOrders } from './utils'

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
    // 1. Shift by category (if category exists)
    await shiftSortOrders(supabase, 'faqs', null, input.sort_order, { category: input.category })

    const { data, error } = await supabase
        .from('faqs')
        .insert(input)
        .select()
        .single()
    return { data: data as FAQ | null, error }
}

export async function updateFAQ( supabase: SupabaseClient, id: string, input: Partial<Omit<FAQ, 'id' | 'created_at' | 'updated_at'>>) {
    // 1. Reorder
    if (input.sort_order !== undefined) {
        const { data: old } = await supabase.from('faqs').select('sort_order, category').eq('id', id).single()
        if (old && old.sort_order !== input.sort_order) {
            await shiftSortOrders(supabase, 'faqs', old.sort_order, input.sort_order, { category: input.category || old.category })
        }
    }

    const { data, error } = await supabase
        .from('faqs')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as FAQ | null, error }
}

export async function deleteFAQ(supabase: SupabaseClient, id: string) {
    const { data: old } = await supabase.from('faqs').select('sort_order, category').eq('id', id).single()

    const { error } = await supabase
        .from('faqs')
        .delete()
        .eq('id', id)
    
    if (!error && old) {
        await collapseSortOrders(supabase, 'faqs', old.sort_order, { category: old.category })
    }

    return { error }
}
