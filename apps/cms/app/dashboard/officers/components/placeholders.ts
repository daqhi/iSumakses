export type Officer = {
    id: number
    name: string
    position: string
    description: string
    photo: string
    sort_order: number
    status: 'active' | 'inactive'
}

export const PLACEHOLDER_OFFICERS: Officer[] = [
    {
        id: 1,
        name: 'Maria Santos',
        position: 'President',
        description: 'Leads the organization and oversees all operations.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Maria+Santos',
        sort_order: 1,
        status: 'active',
    },
    {
        id: 2,
        name: 'Juan dela Cruz',
        position: 'Vice President',
        description: 'Assists the President and manages internal affairs.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Juan+dela+Cruz',
        sort_order: 2,
        status: 'active',
    },
    {
        id: 3,
        name: 'Ana Reyes',
        position: 'Secretary',
        description: 'Handles documentation, minutes, and correspondence.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Ana+Reyes',
        sort_order: 3,
        status: 'active',
    },
    {
        id: 4,
        name: 'Carlos Mendoza',
        position: 'Treasurer',
        description: 'Manages the financial accounts and budgeting.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Carlos+Mendoza',
        sort_order: 4,
        status: 'active',
    },
    {
        id: 5,
        name: 'Sofia Lim',
        position: 'Auditor',
        description: 'Reviews financial records and ensures compliance.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Sofia+Lim',
        sort_order: 5,
        status: 'active',
    },
    {
        id: 6,
        name: 'Marco Villanueva',
        position: 'Public Relations Officer',
        description: 'Manages communications and public engagement.',
        photo: 'https://api.dicebear.com/7.x/initials/svg?seed=Marco+Villanueva',
        sort_order: 6,
        status: 'inactive',
    },
]
