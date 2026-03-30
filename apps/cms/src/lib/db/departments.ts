import { SupabaseClient } from '@supabase/supabase-js'
import { Department } from '@repo/supabase/types'
import { shiftSortOrders, collapseSortOrders } from './utils'

export async function listDepartments(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('sort_order', { ascending: true })
    return { data: data as Department[], error }
}

export async function createDepartment(supabase: SupabaseClient, input: Omit<Department, 'id' | 'created_at' | 'updated_at'>) {
    // 1. Shift existing items to make room
    await shiftSortOrders(supabase, 'departments', null, input.sort_order)

    const { data, error } = await supabase
        .from('departments')
        .insert(input)
        .select()
        .single()
    return { data: data as Department | null, error }
}

export async function updateDepartment(supabase: SupabaseClient, id: string, input: Partial<Omit<Department, 'id' | 'created_at' | 'updated_at'>>) {
    // 1. Handle reordering if sort_order changed
    if (input.sort_order !== undefined) {
        const { data: old } = await supabase.from('departments').select('sort_order').eq('id', id).single()
        if (old && old.sort_order !== input.sort_order) {
            await shiftSortOrders(supabase, 'departments', old.sort_order, input.sort_order)
        }
    }

    const { data, error } = await supabase
        .from('departments')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Department | null, error }
}

export async function deleteDepartment(supabase: SupabaseClient, id: string) {
    // 1. Fetch old order before deleting
    const { data: old } = await supabase.from('departments').select('sort_order').eq('id', id).single()
    
    const { error } = await supabase
        .from('departments')
        .delete()
        .eq('id', id)
    
    // 2. Collapse gap
    if (!error && old) {
        await collapseSortOrders(supabase, 'departments', old.sort_order)
    }
    
    return { error }
}
