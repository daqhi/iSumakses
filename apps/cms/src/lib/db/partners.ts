import { SupabaseClient } from '@supabase/supabase-js'
import { Partner } from '../types'
import { shiftSortOrders, collapseSortOrders } from './utils'

export async function listPartners(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('partners').select('*')
    return { data: data as Partner[], error }
}

export async function listPartnersBySortOrder(supabase: SupabaseClient){
    const { data, error } = await supabase
        .from('partners')
        .select('*')
        .order('sort_order')
    return { data: data as Partner[], error }
}

export async function getPartnerById(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('partners')
        .select('*')
        .eq('id', id)
        .single()
    return { data: data as Partner | null, error }
}

export async function createPartner(supabase: SupabaseClient, input: Omit<Partner, 'id' | 'created_at' | 'updated_at'>) {
    // 1. Shift
    await shiftSortOrders(supabase, 'partners', null, input.sort_order)

    const { data, error } = await supabase
        .from('partners')
        .insert(input)
        .select()
        .single()
    return { data: data as Partner | null, error }
}

export async function updatePartner( supabase: SupabaseClient, id: string, input: Partial<Omit<Partner, 'id' | 'created_at' | 'updated_at'>>) {
    // 1. Reorder
    if (input.sort_order !== undefined) {
        const { data: old } = await supabase.from('partners').select('sort_order').eq('id', id).single()
        if (old && old.sort_order !== input.sort_order) {
            await shiftSortOrders(supabase, 'partners', old.sort_order, input.sort_order)
        }
    }

    const { data, error } = await supabase
        .from('partners')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Partner | null, error }
}

export async function deletePartner(supabase: SupabaseClient, id: string) {
    const { data: old } = await supabase.from('partners').select('sort_order').eq('id', id).single()

    const { error } = await supabase
        .from('partners')
        .delete()
        .eq('id', id)
    
    if (!error && old) {
        await collapseSortOrders(supabase, 'partners', old.sort_order)
    }

    return { error }
}
