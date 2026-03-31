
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

export interface Department {
    id: string
    name: string
    sort_order: number
    created_at: string
    updated_at: string
}

export interface Officer {
    id: string
    name: string
    position: string
    photo: string
    department_id: string | null
    hierarchy_tier: number
    sort_order: number
    status: 'draft' | 'published' | 'archived'
    created_at: string
    updated_at: string
    department?: Department
}

export interface Partner {
    id: string
    name: string
    logo: string
    url: string
    description: string
    tier: number
    sort_order: number
    status: 'draft' | 'published' | 'archived'
    created_at: string
    updated_at: string
}

export interface Program {
    id: string
    slug: string
    participant_num: number | null
    title: string
    description: string
    image: string
    location: string
    start_date: string
    end_date: string | null
    registration_link: string
    is_registration_open?: boolean
    status_override: 'upcoming' | 'past' | null
    status: Status
    created_at: string
    updated_at: string
}

export interface FAQ {
    id: string
    question: string
    answer: string
    category: string
    sort_order: number
    status: Status
    created_at: string
    updated_at: string
}

export interface SiteSetting {
    key: string
    value: Record<string, unknown>
    updated_at: string
}

export interface Content {
    id: string
    type: string
    slug: string
    data: Record<string, unknown>
    status: Status
    sort_order: number
    created_at: string
    updated_at: string
}

export interface MediaItem {
    id: string;
    name: string;
    path: string;
    url: string;
    mime_type: string;
    created_at: string;
}
