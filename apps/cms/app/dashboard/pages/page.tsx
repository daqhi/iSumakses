import Link from 'next/link'
import { createClient } from '@repo/supabase/server'
import { listPages } from '@/src/lib/db/pages'
import type { Page } from '@/src/lib/types'
import Header from '../components/Header'
import AddButton from '@/app/components/AddButton'

const STATUS_STYLES: Record<string, string> = {
    published: 'bg-green-100 text-green-700',
    draft:     'bg-yellow-100 text-yellow-700',
    archived:  'bg-gray-100 text-gray-500',
}

function StatusBadge({ status }: { status: Page['status'] }) {
    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${STATUS_STYLES[status] ?? 'bg-gray-100 text-gray-500'}`}>
            {status}
        </span>
    )
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-PH', {
        year: 'numeric', month: 'short', day: 'numeric',
    })
}

export const dynamic = 'force-dynamic'

export default async function PagesPage() {
    const supabase = await createClient()
    const { data: pages, error } = await listPages(supabase)

    return (
        <div className="space-y-6 mr-4">
            <div className="flex items-center justify-between">
                <Header title="Pages" description="Manage your website pages here." />
                {/* <Link
                    href="/dashboard/pages/new"
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
                >
                    Add Page
                </Link> */}
            </div>

            {error && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    Failed to load pages: {error.message}
                </div>
            )}

            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Slug</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Last Updated</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {!pages?.length ? (
                            <tr>
                                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                                    No pages found.
                                </td>
                            </tr>
                        ) : pages.map((page) => (
                            <tr key={page.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-medium text-gray-900">{page.title}</td>
                                <td className="px-4 py-3 text-gray-500 font-mono">/{page.slug}</td>
                                <td className="px-4 py-3"><StatusBadge status={page.status} /></td>
                                <td className="px-4 py-3 text-gray-500">{formatDate(page.updated_at)}</td>
                                <td className="px-4 py-3 text-right">
                                    <Link
                                        href={`/dashboard/pages/${page.slug}`}
                                        className="text-blue-600 hover:underline text-xs font-medium"
                                    >
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
