import type { SupabaseClient } from '@supabase/supabase-js'


export async function listMedia(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false })
    return { data, error }
}

export async function uploadMedia(supabase: SupabaseClient, file: File) {
    const uniquePath = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
        .from('media')
        .upload(uniquePath, file)

    if (error) return { data, error }

    const publicUrl = supabase.storage.from('media').getPublicUrl(data.path).data.publicUrl;

    const { data: dbData, error: dbError } = await supabase.from('media').insert({
        name: file.name,
        path: data.path,
        url: publicUrl,
        mime_type: file.type,
    }).select().single()

    return { data: dbData, error: dbError }
}

export async function deleteMedia(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('media')
        .delete()
        .eq('id', id)
        .select()
        .single()
    if (error) return { data, error }

    await supabase.storage
        .from('media')
        .remove([data.path])
    
    return { data, error }
}