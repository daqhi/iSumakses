
export type Status = 'draft' | 'published' | 'archived'

export interface PageSection {
    key: string
    data: Record<string, unknown>
}

export interface Page {
    id: string
    slug: string
    title: string
    sections: PageSection[]
    status: Status
    created_at: string
    updated_at: string
}

export type PageInput = Omit<Page, 'id' | 'created_at' | 'updated_at'>
