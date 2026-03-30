import { SupabaseClient } from '@supabase/supabase-js'
import { Officer } from '@/src/lib/types'
import { shiftSortOrders, collapseSortOrders } from './utils'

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
        .order('sort_order', { ascending: true })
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
    // 1. Shift Hierarchy Tier within department
    await shiftSortOrders(supabase, 'officers', null, input.hierarchy_tier, { department_id: input.department_id }, 'hierarchy_tier')
    
    // 2. Shift Sort Order within tier
    await shiftSortOrders(supabase, 'officers', null, input.sort_order, { 
        department_id: input.department_id,
        hierarchy_tier: input.hierarchy_tier
    })

    const { data, error } = await supabase
        .from('officers')
        .insert(input)
        .select('*, department:departments(*)')
        .single()
    return { data: data as Officer | null, error }
}

export async function updateOfficer(supabase: SupabaseClient, id: string, input: Partial<Omit<Officer, 'id' | 'created_at' | 'updated_at' | 'department'>>) {
    // 1. Handle reordering
    const { data: old } = await supabase.from('officers').select('hierarchy_tier, sort_order, department_id').eq('id', id).single()
    
    if (old) {
        // Handle Tier change
        if (input.hierarchy_tier !== undefined && input.hierarchy_tier !== old.hierarchy_tier) {
            await shiftSortOrders(supabase, 'officers', old.hierarchy_tier, input.hierarchy_tier, { 
                department_id: input.department_id || old.department_id 
            }, 'hierarchy_tier')
        }
        
        // Handle Sort Order change
        if (input.sort_order !== undefined && input.sort_order !== old.sort_order) {
            await shiftSortOrders(supabase, 'officers', old.sort_order, input.sort_order, { 
                department_id: input.department_id || old.department_id,
                hierarchy_tier: input.hierarchy_tier || old.hierarchy_tier
            })
        }
    }

    const { data, error } = await supabase
        .from('officers')
        .update(input)
        .eq('id', id)
        .select('*, department:departments(*)')
        .single()
    return { data: data as Officer | null, error }
}

export async function deleteOfficer(supabase: SupabaseClient, id: string) {
    const { data: old } = await supabase.from('officers').select('hierarchy_tier, sort_order, department_id').eq('id', id).single()

    const { error } = await supabase
        .from('officers')
        .delete()
        .eq('id', id)
    
    if (!error && old) {
        // Collapse tier
        await collapseSortOrders(supabase, 'officers', old.hierarchy_tier, { department_id: old.department_id }, 'hierarchy_tier')
        // Collapse sort order
        await collapseSortOrders(supabase, 'officers', old.sort_order, { 
            department_id: old.department_id,
            hierarchy_tier: old.hierarchy_tier
        })
    }

    return { error }
}
