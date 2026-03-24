import { SupabaseClient } from '@supabase/supabase-js'
import { Program } from '../types'

export async function listPrograms(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('programs').select('*')
        .order('start_date', { ascending: true })
    return { data: data as Program[], error }
}

export async function getProgramById(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('programs')
        .select('*')
        .eq('id', id)
        .single()
    return { data: data as Program | null, error }
}

export async function createProgram(supabase: SupabaseClient, input: Omit<Program, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
        .from('programs')
        .insert(input)
        .select()
        .single()
    return { data: data as Program | null, error }
}

export async function updateProgram( supabase: SupabaseClient, id: string, input: Partial<Omit<Program, 'id' | 'created_at' | 'updated_at'>>) {
    const { data, error } = await supabase
        .from('programs')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Program | null, error }
}

export async function deleteProgram(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('programs')
        .delete()
        .eq('id', id)
    return { error }
}
