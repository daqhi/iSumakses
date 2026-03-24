'use client'

import React, { useEffect, useState, use, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@repo/supabase/client'
import { getPageBySlug, updatePage, createPage, deletePage } from '@/src/lib/db/pages'
import type { PageSection, Status } from '@/src/lib/types'
import RichTextEditor from '../components/RichTextEditor'

// ─── Section field schema ────────────────────────────────────────────────────
// For each page slug, define what fields are editable in the CMS panel.
// The website pages read these exact keys from the `sections` array in Supabase.

type FieldType = 'text' | 'textarea' | 'richtext' | 'list'

interface FieldSchema {
    key: string
    label: string
    type: FieldType
    placeholder?: string
}

interface SectionSchema {
    key: string
    label: string
    fields: FieldSchema[]
}

const PAGE_SCHEMA: Record<string, SectionSchema[]> = {
    'about/overview': [
        {
            key: 'heading', label: 'Page Heading', fields: [
                { key: 'text', label: 'Heading', type: 'text', placeholder: 'About i-SUMAKSES' },
            ]
        },
        {
            key: 'subheading', label: 'Subheading', fields: [
                { key: 'text', label: 'Subheading', type: 'text', placeholder: 'Transforming lives through digital literacy...' },
            ]
        },
        {
            key: 'body_a', label: 'Body Paragraph 1', fields: [
                { key: 'text', label: 'Text', type: 'textarea', placeholder: 'First paragraph of the body text...' },
            ]
        },
        {
            key: 'body_b', label: 'Body Paragraph 2', fields: [
                { key: 'text', label: 'Text', type: 'textarea', placeholder: 'Second paragraph of the body text...' },
            ]
        },
        {
            key: 'focus_areas', label: 'Our Focus Areas (one per line)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Digital Literacy Education\nOnline Safety & Security\n...' },
            ]
        },
        {
            key: 'approach', label: 'Our Approach (one per line)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Community-first programs\n...' },
            ]
        },
        {
            key: 'impact', label: 'Our Impact (one per line)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: '500+ youth reached\n...' },
            ]
        },
    ],
    'about/mission-vision': [
        {
            key: 'vision', label: 'Our Vision', fields: [
                { key: 'text', label: 'Vision text', type: 'textarea', placeholder: 'A generation of...' },
            ]
        },
        {
            key: 'mission', label: 'Our Mission', fields: [
                { key: 'text', label: 'Mission text', type: 'textarea', placeholder: 'To empower youth...' },
            ]
        },
        {
            key: 'mission_achieve', label: 'We Achieve This By (one per line)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Promoting safe digital behavior\n...' },
            ]
        },
    ],
    'get-involved/join-us': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Become a Member' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'Membership is free and open to all...' },
            ]
        },
        {
            key: 'benefits', label: 'Member Benefits', fields: [
                { key: 'title', label: 'Section Title', type: 'text', placeholder: 'Member Benefits' },
                { key: 'items', label: 'Benefits (one per line)', type: 'list', placeholder: 'Free access to all workshops\nPriority registration...' },
            ]
        },
        {
            key: 'requirements', label: 'Membership Requirements', fields: [
                { key: 'title', label: 'Section Title', type: 'text', placeholder: 'Membership Requirements' },
                { key: 'items', label: 'Requirements (one per line)', type: 'list', placeholder: 'Filipino youth aged 15-30\nPassion for learning...' },
            ]
        },
        {
            key: 'form', label: 'Form Section', fields: [
                { key: 'title', label: 'Form Title', type: 'text', placeholder: 'Membership Application Form' },
            ]
        }
    ],
    'get-involved/volunteer': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Volunteer Opportunities' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'Make a difference by sharing your time...' },
            ]
        },
        {
            key: 'opportunities', label: 'Opportunities (Format: Title | Description)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Volunteer for events | Assist in organizing...\nMentor youth | Share your knowledge...' },
            ]
        },
        {
            key: 'form', label: 'Form Section', fields: [
                { key: 'title', label: 'Form Title', type: 'text', placeholder: 'Volunteer Application Form' },
            ]
        }
    ],
    'get-involved/partner-with-us': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Partner With i-SUMAKSES' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'We are always looking for organizations...' },
            ]
        },
        {
            key: 'opportunities', label: 'Partnership Opportunities', fields: [
                { key: 'title', label: 'Section Title', type: 'text', placeholder: 'Partnership Opportunities' },
                { key: 'items', label: 'Items (Format: Title | Description)', type: 'list', placeholder: 'Corporate Partnerships | CSR programs...\n...' },
            ]
        },
        {
            key: 'offers', label: 'What We Offer', fields: [
                { key: 'title', label: 'Section Title', type: 'text', placeholder: 'What We Offer' },
                { key: 'items', label: 'Items (Format: Title | Description)', type: 'list', placeholder: 'Brand Visibility | Showcase your commitment...\n...' },
            ]
        }
    ],
    'get-involved/book-us': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Book Our Programs' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'Invite i-SUMAKSES to conduct programs...' },
            ]
        },
        {
            key: 'category_1', label: 'Category 1', fields: [
                { key: 'title', label: 'Title', type: 'text', placeholder: 'Digital Literacy Workshops' },
                { key: 'items', label: 'Items (one per line)', type: 'list', placeholder: 'Basic to advanced digital skills training\n...' },
            ]
        },
        {
            key: 'category_2', label: 'Category 2', fields: [
                { key: 'title', label: 'Title', type: 'text', placeholder: 'Financial Empowerment' },
                { key: 'items', label: 'Items (one per line)', type: 'list', placeholder: 'Entrepreneurship workshops\n...' },
            ]
        },
        {
            key: 'category_3', label: 'Category 3', fields: [
                { key: 'title', label: 'Title', type: 'text', placeholder: 'Leadership Development' },
                { key: 'items', label: 'Items (one per line)', type: 'list', placeholder: 'Mental health programs\n...' },
            ]
        }
    ],
    // default generic sections for all other pages
    '__default__': [
        {
            key: 'content', label: 'Page Content', fields: [
                { key: 'html', label: 'Content (Rich Text)', type: 'richtext' },
            ]
        }
    ],
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sectionsToData(sections: PageSection[]): Record<string, Record<string, unknown>> {
    const map: Record<string, Record<string, unknown>> = {}
    for (const s of sections) map[s.key] = s.data as Record<string, unknown>
    return map
}

function dataToSections(schema: SectionSchema[], data: Record<string, Record<string, unknown>>): PageSection[] {
    return schema.map(s => ({
        key: s.key,
        data: data[s.key] ?? {}
    }))
}

const WEBSITE_BASE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || 'http://localhost:3001'

const STATUS_STYLES: Record<string, string> = {
    published: 'bg-green-100 text-green-700 border-green-200',
    draft: 'bg-amber-100 text-amber-700 border-amber-200',
    archived: 'bg-gray-100 text-gray-500 border-gray-200',
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function EditPage({ params }: { params: Promise<{ slug: string | string[] }> }) {
    const router = useRouter()
    const supabase = createClient()
    const resolvedParams = use(params)
    const slugParams = Array.isArray(resolvedParams.slug) ? resolvedParams.slug.join('/') : resolvedParams.slug
    const isNew = slugParams === 'new'

    const schema = PAGE_SCHEMA[slugParams] ?? PAGE_SCHEMA['__default__']

    const [isLoading, setIsLoading] = useState(!isNew)
    const [isSaving, setIsSaving] = useState(false)
    const [isDirty, setIsDirty] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
    const [pageId, setPageId] = useState<string | null>(null)
    const [previewKey, setPreviewKey] = useState(0) // bump to reload iframe

    // Meta fields
    const [title, setTitle] = useState('')
    const [slug, setSlug] = useState('')
    const [status, setStatus] = useState<Status>('draft')

    // Section data keyed by section key
    const [sectionData, setSectionData] = useState<Record<string, Record<string, unknown>>>({})
    const iframeRef = useRef<HTMLIFrameElement>(null)

    const handleIframeLoad = () => {
        if (!iframeRef.current) return
        try {
            const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow?.document
            if (!doc) return

            doc.addEventListener("click", (e) => {
                const target = e.target as HTMLElement
                if (target.tagName === "A" || target.closest('a')) {
                    e.preventDefault()
                }
            })
        } catch (err) {
            console.warn("Could not attach click listener to iframe (likely cross-origin restriction):", err)
        }
    }

    useEffect(() => {
        if (isNew) return
        let isMounted = true
        setIsLoading(true)
        const load = async () => {
            const { data, error } = await getPageBySlug(supabase, slugParams)
            if (!isMounted) return
            if (error || !data) {
                setMessage({ type: 'error', text: 'Page not found.' })
                setIsLoading(false)
                return
            }
            setPageId(data.id)
            setTitle(data.title)
            setSlug(data.slug)
            setStatus(data.status)
            setSectionData(sectionsToData(data.sections || []))
            setIsLoading(false)
        }
        load()
        return () => { isMounted = false }
    }, [isNew, slugParams, supabase])

    const markDirty = () => setIsDirty(true)

    const updateField = (sectionKey: string, fieldKey: string, value: string) => {
        setSectionData(prev => ({
            ...prev,
            [sectionKey]: {
                ...prev[sectionKey],
                [fieldKey]: fieldKey === 'items' ? value.split('\n') : value,
            }
        }))
        markDirty()
    }

    const getFieldValue = (sectionKey: string, fieldKey: string): string => {
        const val = sectionData[sectionKey]?.[fieldKey]
        if (Array.isArray(val)) return val.join('\n')
        return (val as string) ?? ''
    }

    const handleSave = async () => {
        setIsSaving(true)
        setMessage(null)
        try {
            const sections = dataToSections(schema, sectionData)
            const input = { title, slug, status, sections }
            if (isNew) {
                const { error } = await createPage(supabase, input)
                if (error) throw error
                setMessage({ type: 'success', text: 'Page created successfully.' })
                setTimeout(() => router.push('/dashboard/pages'), 1500)
            } else {
                if (!pageId) throw new Error('Missing page ID')
                const { error } = await updatePage(supabase, pageId, input)
                if (error) throw error
                setMessage({ type: 'success', text: 'Saved!' })
                setIsDirty(false)
                setPreviewKey(k => k + 1) // Reload iframe to reflect changes
                setTimeout(() => setMessage(null), 3000)
            }
        } catch (err: unknown) {
            setMessage({ type: 'error', text: (err as Error).message || 'Failed to save.' })
        } finally {
            setIsSaving(false)
        }
    }

    const handleDelete = async () => {
        if (!pageId || isNew || !window.confirm('Delete this page?')) return
        setIsSaving(true)
        try {
            const { error } = await deletePage(supabase, pageId)
            if (error) throw error
            router.push('/dashboard/pages')
        } catch (err: unknown) {
            setMessage({ type: 'error', text: (err as Error).message || 'Failed to delete.' })
            setIsSaving(false)
        }
    }

    const toggleStatus = async () => {
        const next: Status = status === 'published' ? 'draft' : 'published'
        setStatus(next)
        markDirty()
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full py-20">
                <div className="flex items-center gap-3 text-gray-400">
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Loading page...
                </div>
            </div>
        )
    }

    const previewUrl = isNew ? null : `${WEBSITE_BASE_URL}/${slugParams}?preview=true`

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white shrink-0 gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        onClick={() => router.push('/dashboard/pages')}
                        className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
                        title="Back to pages"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>
                    <div className="min-w-0">
                        <input
                            value={title}
                            onChange={e => { setTitle(e.target.value); markDirty() }}
                            className="text-base font-semibold text-gray-900 bg-transparent border-none outline-none w-full truncate focus:ring-1 focus:ring-blue-200 rounded px-1"
                            placeholder="Page title"
                        />
                        <p className="text-xs text-gray-400 font-mono px-1">/{slug}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    {/* Status toggle */}
                    <button
                        onClick={toggleStatus}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${STATUS_STYLES[status]}`}
                    >
                        <span className={`h-1.5 w-1.5 rounded-full ${status === 'published' ? 'bg-green-500' : status === 'draft' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                        {status === 'published' ? 'Published' : status === 'draft' ? 'Draft' : 'Archived'}
                        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 opacity-60" fill="currentColor">
                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>

                    {isDirty && (
                        <span className="text-xs text-amber-600 font-medium px-2">Unsaved changes</span>
                    )}

                    {message && (
                        <span className={`text-xs font-medium px-2 ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                            {message.text}
                        </span>
                    )}

                    {!isNew && (
                        <button
                            onClick={handleDelete}
                            disabled={isSaving}
                            className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            Delete
                        </button>
                    )}

                    {previewUrl && (
                        <a
                            href={previewUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Open ↗
                        </a>
                    )}

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {isSaving ? 'Saving…' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Split view */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left: Website preview iframe */}
                {!isNew && previewUrl ? (
                    <div className="flex-1 bg-gray-100 border-r border-gray-200 overflow-hidden relative">
                        <div className="absolute top-2 left-3 text-xs text-gray-400 font-medium z-10 bg-white/80 backdrop-blur px-2 py-0.5 rounded-full">
                            Live Preview (refreshes on Save)
                        </div>
                        <iframe
                            key={previewKey}
                            ref={iframeRef}
                            src={previewUrl}
                            onLoad={handleIframeLoad}
                            className="w-full h-full border-none scale-[0.85] origin-top-left"
                            style={{ width: '118%', height: '118%' }}
                            title="Page Preview"
                            sandbox="allow-scripts allow-same-origin"
                        />
                    </div>
                ) : (
                    <div className="flex-1 bg-gray-50 border-r border-gray-200 flex items-center justify-center">
                        <div className="text-center text-gray-400">
                            <svg className="h-16 w-16 mx-auto mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <p className="text-sm font-medium">Save the page first to enable live preview</p>
                        </div>
                    </div>
                )}

                {/* Right: Section editor panel */}
                <div className="w-[400px] shrink-0 flex flex-col overflow-hidden bg-white">
                    <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Page Sections</p>
                        <p className="text-xs text-gray-400 mt-0.5">Edit the text content of each section</p>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                        {/* Slug field (only for new pages) */}
                        {isNew && (
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Page Slug</label>
                                <input
                                    value={slug}
                                    onChange={e => { setSlug(e.target.value); markDirty() }}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                    placeholder="e.g. about/overview"
                                />
                            </div>
                        )}

                        {schema.map(section => (
                            <div key={section.key} className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-3">
                                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{section.label}</p>
                                {section.fields.map(field => (
                                    <div key={field.key}>
                                        {field.type === 'text' && (
                                            <input
                                                value={getFieldValue(section.key, field.key)}
                                                onChange={e => updateField(section.key, field.key, e.target.value)}
                                                placeholder={field.placeholder}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            />
                                        )}
                                        {field.type === 'textarea' && (
                                            <textarea
                                                value={getFieldValue(section.key, field.key)}
                                                onChange={e => updateField(section.key, field.key, e.target.value)}
                                                placeholder={field.placeholder}
                                                rows={4}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                                            />
                                        )}
                                        {field.type === 'list' && (
                                            <div>
                                                <p className="text-[10px] text-gray-400 mb-1">One item per line</p>
                                                <textarea
                                                    value={getFieldValue(section.key, field.key)}
                                                    onChange={e => updateField(section.key, field.key, e.target.value)}
                                                    placeholder={field.placeholder}
                                                    rows={5}
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none font-mono"
                                                />
                                            </div>
                                        )}
                                        {field.type === 'richtext' && (
                                            <RichTextEditor
                                                value={getFieldValue(section.key, field.key)}
                                                onChange={html => updateField(section.key, field.key, html)}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
