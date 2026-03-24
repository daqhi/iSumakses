import { SupabaseClient } from '@supabase/supabase-js'
import { SiteSetting } from '../types'

export async function listSettings(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('site_settings').select('*')
    return { data: data as SiteSetting[], error }
}

export async function getSettingByKey(supabase: SupabaseClient, key: string) {
    const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('key', key)
        .single()
    return { data: data as SiteSetting | null, error }
}

export async function upsertSetting(supabase: SupabaseClient, key: string, value: Record<string, unknown>) {
    const { data, error } = await supabase
        .from('site_settings')
        .upsert({ key, value, updated_at: new Date().toISOString() })
        .select()
        .single()
    return { data: data as SiteSetting | null, error }
}

export async function deleteSetting(supabase: SupabaseClient, key: string) {
    const { error } = await supabase
        .from('site_settings')
        .delete()
        .eq('key', key)
    return { error }
}
