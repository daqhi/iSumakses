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
    filters: Record<string, any> = {},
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

    const { data: items, error: fetchError } = await query
    if (fetchError || !items) return

    const updates: Promise<any>[] = []

    if (oldOrder === null) {
        // CASE: CREATING NEW ITEM at newOrder
        // Shift all items >= newOrder up by 1
        items.forEach(item => {
            const currentOrder = item[orderColumn]
            if (currentOrder >= newOrder) {
                updates.push(
                    supabase.from(table).update({ [orderColumn]: currentOrder + 1 }).eq('id', item.id)
                )
            }
        })
    } else if (newOrder < oldOrder) {
        // CASE: MOVING UP (e.g. 9 to 2)
        // Shift all items between newOrder and oldOrder-1 UP by 1
        items.forEach(item => {
            const currentOrder = item[orderColumn]
            if (currentOrder >= newOrder && currentOrder < oldOrder) {
                updates.push(
                    supabase.from(table).update({ [orderColumn]: currentOrder + 1 }).eq('id', item.id)
                )
            }
        })
    } else if (newOrder > oldOrder) {
        // CASE: MOVING DOWN (e.g. 2 to 5)
        // Shift all items between oldOrder+1 and newOrder DOWN by 1
        items.forEach(item => {
            const currentOrder = item[orderColumn]
            if (currentOrder > oldOrder && currentOrder <= newOrder) {
                updates.push(
                    supabase.from(table).update({ [orderColumn]: currentOrder - 1 }).eq('id', item.id)
                )
            }
        })
    }

    // Run updates concurrently
    if (updates.length > 0) {
        await Promise.all(updates)
    }
}

/**
 * Collapses the gap left after an item is deleted.
 * 
 * @param supabase The Supabase client
 * @param table The table name
 * @param deletedOrder The sort_order of the deleted item
 * @param filters Optional column filters (e.g. { department_id: '...' })
 * @param orderColumn The name of the order column
 */
export async function collapseSortOrders(
    supabase: SupabaseClient,
    table: string,
    deletedOrder: number,
    filters: Record<string, any> = {},
    orderColumn: string = 'sort_order'
) {
    let query = supabase.from(table).select(`id, ${orderColumn}`)

    Object.entries(filters).forEach(([col, val]) => {
        if (val !== undefined && val !== null) {
            query = query.eq(col, val)
        }
    })

    const { data: items, error: fetchError } = await query
    if (fetchError || !items) return

    const updates: Promise<any>[] = []

    items.forEach(item => {
        const currentOrder = item[orderColumn]
        if (currentOrder > deletedOrder) {
            updates.push(
                supabase.from(table).update({ [orderColumn]: currentOrder - 1 }).eq('id', item.id)
            )
        }
    })

    if (updates.length > 0) {
        await Promise.all(updates)
    }
}
