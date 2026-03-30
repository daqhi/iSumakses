import { SupabaseClient } from '@supabase/supabase-js'

/**
 * Automatically shifts sort_order values to accommodate a new or updated item.
 * 
 * @param supabase The Supabase client
 * @param table The table name (e.g., 'partners', 'officers')
 * @param oldOrder The previous sort_order (null if creating a new item)
 * @param newOrder The intended sort_order
 * @param filters Optional column filters (e.g. { department_id: '...' }) to scope the shifting
 * @param orderColumn The name of the order column (defaults to 'sort_order')
 */
export async function shiftSortOrders(
    supabase: SupabaseClient,
    table: string,
    oldOrder: number | null,
    newOrder: number,
    filters: Record<string, string | number | boolean | null | undefined> = {},
    orderColumn: string = 'sort_order'
) {
    // 1. Determine the range of affected items
    let query = supabase.from(table).select(`id, ${orderColumn}`)

    // Apply scoping filters
    Object.entries(filters).forEach(([col, val]) => {
        if (val !== undefined && val !== null) {
            query = query.eq(col, val)
        }
    })

    const { data, error: fetchError } = await query
    if (fetchError || !data) return

    const items = data as unknown as (Record<string, unknown> & { id: string })[]
    const updates: Promise<void>[] = []

    if (oldOrder === null) {
        // CASE: CREATING NEW ITEM at newOrder
        items.forEach(item => {
            const currentOrder = item[orderColumn] as number
            if (currentOrder >= newOrder) {
                updates.push((async () => {
                    await supabase.from(table).update({ [orderColumn]: currentOrder + 1 }).eq('id', item.id)
                })())
            }
        })
    } else if (newOrder < oldOrder) {
        // CASE: MOVING UP
        items.forEach(item => {
            const currentOrder = item[orderColumn] as number
            if (currentOrder >= newOrder && currentOrder < oldOrder) {
                updates.push((async () => {
                    await supabase.from(table).update({ [orderColumn]: currentOrder + 1 }).eq('id', item.id)
                })())
            }
        })
    } else if (newOrder > oldOrder) {
        // CASE: MOVING DOWN
        items.forEach(item => {
            const currentOrder = item[orderColumn] as number
            if (currentOrder > oldOrder && currentOrder <= newOrder) {
                updates.push((async () => {
                    await supabase.from(table).update({ [orderColumn]: currentOrder - 1 }).eq('id', item.id)
                })())
            }
        })
    }

    if (updates.length > 0) {
        await Promise.all(updates)
    }
}

/**
 * Collapses the gap left after an item is deleted.
 */
export async function collapseSortOrders(
    supabase: SupabaseClient,
    table: string,
    deletedOrder: number,
    filters: Record<string, string | number | boolean | null | undefined> = {},
    orderColumn: string = 'sort_order'
) {
    let query = supabase.from(table).select(`id, ${orderColumn}`)

    Object.entries(filters).forEach(([col, val]) => {
        if (val !== undefined && val !== null) {
            query = query.eq(col, val)
        }
    })

    const { data, error: fetchError } = await query
    if (fetchError || !data) return

    const items = data as unknown as (Record<string, unknown> & { id: string })[]
    const updates: Promise<void>[] = []

    items.forEach(item => {
        const currentOrder = item[orderColumn] as number
        if (currentOrder > deletedOrder) {
            updates.push((async () => {
                await supabase.from(table).update({ [orderColumn]: currentOrder - 1 }).eq('id', item.id)
            })())
        }
    })

    if (updates.length > 0) {
        await Promise.all(updates)
    }
}
