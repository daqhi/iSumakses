import { SupabaseClient } from '@supabase/supabase-js'
import { Department } from '@repo/supabase/types'

export async function listDepartments(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('sort_order', { ascending: true })
    return { data: data as Department[], error }
}

export async function createDepartment(supabase: SupabaseClient, input: Omit<Department, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
        .from('departments')
        .insert(input)
        .select()
        .single()
    return { data: data as Department | null, error }
}

export async function updateDepartment(supabase: SupabaseClient, id: string, input: Partial<Omit<Department, 'id' | 'created_at' | 'updated_at'>>) {
    const { data, error } = await supabase
        .from('departments')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Department | null, error }
}

export async function deleteDepartment(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('departments')
        .delete()
        .eq('id', id)
    return { error }
}
