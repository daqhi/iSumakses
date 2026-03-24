import type { SupabaseClient } from '@supabase/supabase-js'
import type { Page, PageInput, Status } from '@/src/lib/types'

/** List all pages ordered by title */
export async function listPages(supabase: SupabaseClient) {
    const { data, error } = await supabase
        .from('pages')
        .select('*')
        .order('title')

    console.log(data)
    return { data: data as Page[] | null, error }
}

/** Get a single page by slug */
export async function getPageBySlug(supabase: SupabaseClient, slug: string) {
    const { data, error } = await supabase
        .from('pages')
        .select('*')
        .eq('slug', slug)
        .single()
    return { data: data as Page | null, error }
}

/** Get a single page by id */
export async function getPageById(supabase: SupabaseClient, id: string) {
    const { data, error } = await supabase
        .from('pages')
        .select('*')
        .eq('id', id)
        .single()
    return { data: data as Page | null, error }
}

/** Create a new page */
export async function createPage(supabase: SupabaseClient, input: PageInput) {
    const { data, error } = await supabase
        .from('pages')
        .insert(input)
        .select()
        .single()
    return { data: data as Page | null, error }
}

/** Update any fields on a page by id */
export async function updatePage(
    supabase: SupabaseClient,
    id: string,
    input: Partial<PageInput>,
) {
    const { data, error } = await supabase
        .from('pages')
        .update(input)
        .eq('id', id)
        .select()
        .single()
    return { data: data as Page | null, error }
}

/** Delete a page by id */
export async function deletePage(supabase: SupabaseClient, id: string) {
    const { error } = await supabase
        .from('pages')
        .delete()
        .eq('id', id)
    return { error }
}

/** Change just the status of a page */
export async function updatePageStatus(
    supabase: SupabaseClient,
    id: string,
    status: Status,
) {
    const { data, error } = await supabase
        .from('pages')
        .update({ status })
        .eq('id', id)
        .select()
        .single()
    return { data: data as Page | null, error }
}