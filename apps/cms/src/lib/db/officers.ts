import { SupabaseClient } from '@supabase/supabase-js'
import { Officer } from '@/src/lib/types'


export async function listOfficers(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('officers').select('*')
    return { data: data as Officer[], error }
}

export async function listOfficersBySortOrder(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('officers')
        .select('*, department:departments(*)')
        .order('sort_order', { referencedTable: 'departments', ascending: true })
        .order('hierarchy_tier', { ascending: true })
    return { data: data as Officer[], error }
}

export async function getOfficerById(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('officers')
        .select('*')
        .eq('id', id)
        .single()
    return { data: data as Officer | null, error }
}

export async function createOfficer(supabase: SupabaseClient, input: Omit<Officer, 'id' | 'created_at' | 'updated_at' | 'department'>) {
    const { data, error } = await supabase
        .from('officers')
        .insert(input)
        .select('*, department:departments(*)')
        .single()
    return { data: data as Officer | null, error }
}

export async function updateOfficer(supabase: SupabaseClient, id: string, input: Partial<Omit<Officer, 'id' | 'created_at' | 'updated_at' | 'department'>>) {
    const { data, error } = await supabase
        .from('officers')
        .update(input)
        .eq('id', id)
        .select('*, department:departments(*)')
        .single()
    return { data: data as Officer | null, error }
}

export async function deleteOfficer(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('officers')
        .delete()
        .eq('id', id)
    return { error }
}

