import { SupabaseClient } from '@supabase/supabase-js'
import { Partner } from '../types'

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
    const { data, error } = await supabase
        .from('partners')
        .insert(input)
        .select()
        .single()
    return { data: data as Partner | null, error }
}

export async function updatePartner( supabase: SupabaseClient, id: string, input: Partial<Omit<Partner, 'id' | 'created_at' | 'updated_at'>>) {
    const { data, error } = await supabase
        .from('partners')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Partner | null, error }
}

export async function deletePartner(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('partners')
        .delete()
        .eq('id', id)
    return { error }
}
