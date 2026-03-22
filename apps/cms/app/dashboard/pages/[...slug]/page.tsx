'use client'

import React, { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@repo/supabase/client'
import { getPageBySlug, updatePage, createPage, deletePage } from '@/src/lib/db/pages'
import type { PageInput, Status, PageSection } from '@/src/lib/types'
import Header from '../../components/Header'

export default function EditPage({ params }: { params: Promise<{ slug: string | string[] }> }) {
    const router = useRouter()
    const supabase = createClient()
    const resolvedParams = use(params)
    const slugParams = Array.isArray(resolvedParams.slug) ? resolvedParams.slug.join('/') : resolvedParams.slug

    const isNew = slugParams === 'new'

    const [isLoading, setIsLoading] = useState(!isNew)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
    const [pageId, setPageId] = useState<string | null>(null)

    const [formData, setFormData] = useState<PageInput>({
        title: '',
        slug: '',
        status: 'draft',
        sections: [{ key: 'content', data: { html: '' } }]
    })

    const [sectionsJson, setSectionsJson] = useState('[\n  {\n    "key": "content",\n    "data": {\n      "html": "<p>Content goes here...</p>"\n    }\n  }\n]')

    useEffect(() => {
        if (isNew) return

        let isMounted = true
        setIsLoading(true)

        const load = async () => {
            const { data, error } = await getPageBySlug(supabase, slugParams)
            if (error || !data) {
                if (isMounted) {
                    setMessage({ type: 'error', text: 'Page not found or error loading.' })
                    setIsLoading(false)
                }
                return
            }

            if (isMounted) {
                setPageId(data.id)
                setFormData({
                    title: data.title,
                    slug: data.slug,
                    status: data.status,
                    sections: data.sections || []
                })
                setSectionsJson(JSON.stringify(data.sections || [], null, 2))
                setIsLoading(false)
            }
        }

        load()

        return () => { isMounted = false }
    }, [isNew, slugParams, supabase])

    const handleSave = async () => {
        setIsSaving(true)
        setMessage(null)

        try {
            let parsedSections: PageSection[] = []
            try {
                parsedSections = JSON.parse(sectionsJson)
                if (!Array.isArray(parsedSections)) throw new Error('Sections must be an array')
            } catch (e: any) {
                setMessage({ type: 'error', text: 'Invalid JSON in sections: ' + e.message })
                setIsSaving(false)
                return
            }

            const input: PageInput = {
                ...formData,
                sections: parsedSections
            }

            if (isNew) {
                const { data, error } = await createPage(supabase, input)
                if (error) throw error
                setMessage({ type: 'success', text: 'Page created successfully.' })
                setTimeout(() => router.push('/dashboard/pages'), 1500)
            } else {
                if (!pageId) throw new Error("Missing page ID")
                const { error } = await updatePage(supabase, pageId, input)
                if (error) throw error
                setMessage({ type: 'success', text: 'Page updated successfully.' })
                setTimeout(() => setMessage(null), 3000)
            }
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to save page.' })
        } finally {
            setIsSaving(false)
        }
    }

    const handleDelete = async () => {
        if (!pageId || isNew) return
        if (!window.confirm('Are you sure you want to delete this page?')) return

        setIsSaving(true)
        try {
            const { error } = await deletePage(supabase, pageId)
            if (error) throw error
            router.push('/dashboard/pages')
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to delete page.' })
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500 animate-pulse">Loading page...</div>
    }

    return (
        <div className="space-y-6 max-w-4xl pb-10 mr-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <Header 
                    title={isNew ? "Create Page" : "Edit Page"} 
                    description="Configure page details and content sections." 
                />
                <div className="flex gap-3">
                    <button
                        onClick={() => router.push('/dashboard/pages')}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    {!isNew && (
                        <button
                            onClick={handleDelete}
                            disabled={isSaving}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            Delete
                        </button>
                    )}
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 min-w-[100px] shadow-sm cursor-pointer"
                    >
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>

            {message && (
                <div className={`rounded-md border px-4 py-3 text-sm ${
                    message.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'
                }`}>
                    {message.text}
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Page Title (e.g. About Us)"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                                placeholder="about/history"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value as Status })}
                            className="w-full md:w-1/3 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white capitalize"
                        >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sections (JSON Format)</label>
                        <p className="text-xs text-gray-500 mb-2">Configure the content blocks for this page. Must be a valid JSON array of objects with `key` and `data` properties.</p>
                        <textarea
                            value={sectionsJson}
                            onChange={(e) => setSectionsJson(e.target.value)}
                            rows={15}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono bg-gray-50"
                            placeholder="[ { key: 'content', data: { html: '...' } } ]"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
