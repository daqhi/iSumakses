'use client'

import React, { useEffect, useState, use, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@repo/supabase/client'
import { getPageBySlug, updatePage, createPage } from '@/src/lib/db/pages'
import type { PageSection, Status } from '@/src/lib/types'
import RichTextEditor from '../components/RichTextEditor'
import MediaPickerModal from '../components/MediaPickerModal'
import { FileText, ImageIcon } from 'lucide-react'

// ─── Section field schema ────────────────────────────────────────────────────

type FieldType = 'text' | 'textarea' | 'richtext' | 'list' | 'image'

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
    'home': [
        {
            key: 'hero', label: 'Hero Banner', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Step by Step to Digital and Financial Sakses' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'i-SUMAKSES empowers youth...' },
                { key: 'cta_text', label: 'CTA Button Text', type: 'text', placeholder: 'Join the Movement' },
                { key: 'cta_link', label: 'CTA Button Link', type: 'text', placeholder: '/get-involved/volunteer' },
                { key: 'image1', label: 'Carousel Image 1', type: 'image' },
                { key: 'image2', label: 'Carousel Image 2', type: 'image' },
                { key: 'image3', label: 'Carousel Image 3', type: 'image' },
            ]
        },
        {
            key: 'stats', label: 'Impact Statistics', fields: [
                { key: 'online_reach', label: 'Online Reach', type: 'text', placeholder: '2400000' },
                { key: 'socmed_followers', label: 'Social Media Followers', type: 'text', placeholder: '15000' },
                { key: 'youth_empowered', label: 'Youth Empowered', type: 'text', placeholder: '3500' },
                { key: 'programs_conducted', label: 'Programs Conducted', type: 'text', placeholder: '45' },
                { key: 'schools_reached', label: 'Schools Reached', type: 'text', placeholder: '25' },
                { key: 'description', label: 'Impact Summary (SEO)', type: 'textarea', placeholder: 'Provide a brief overview of the scale and reach of your impact...' },
            ]
        },
        {
            key: 'what_we_do', label: 'Pillar 1: Social Media', fields: [
                { key: 'p1_title', label: 'Title', type: 'text' },
                { key: 'p1_desc', label: 'Description', type: 'textarea' },
                { key: 'p1_link', label: 'Link', type: 'text' },
                { key: 'p1_image1', label: 'Image 1', type: 'image' },
                { key: 'p1_image2', label: 'Image 2', type: 'image' },
                { key: 'p1_image3', label: 'Image 3', type: 'image' },
                { key: 'p1_long_desc', label: 'SEO Long Description', type: 'textarea', placeholder: 'Provide detailed, keyword-rich content about your social media impact...' },
            ]
        },
        {
            key: 'what_we_do_2', label: 'Pillar 2: Workshops', fields: [
                { key: 'p2_title', label: 'Title', type: 'text' },
                { key: 'p2_desc', label: 'Description', type: 'textarea' },
                { key: 'p2_link', label: 'Link', type: 'text' },
                { key: 'p2_image1', label: 'Image 1', type: 'image' },
                { key: 'p2_image2', label: 'Image 2', type: 'image' },
                { key: 'p2_image3', label: 'Image 3', type: 'image' },
                { key: 'p2_long_desc', label: 'SEO Long Description', type: 'textarea', placeholder: 'Describe how your workshops empower the community with specific digital skills...' },
            ]
        },
        {
            key: 'what_we_do_3', label: 'Pillar 3: Partnerships', fields: [
                { key: 'p3_title', label: 'Title', type: 'text' },
                { key: 'p3_desc', label: 'Description', type: 'textarea' },
                { key: 'p3_link', label: 'Link', type: 'text' },
                { key: 'p3_image1', label: 'Image 1', type: 'image' },
                { key: 'p3_image2', label: 'Image 2', type: 'image' },
                { key: 'p3_image3', label: 'Image 3', type: 'image' },
                { key: 'p3_long_desc', label: 'SEO Long Description', type: 'textarea', placeholder: 'Detail your institutional partnerships and their role in long-term digital growth...' },
            ]
        },
        {
            key: 'events_header', label: 'Recent Events Header', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Recent Events' },
                { key: 'description', label: 'Section Description (SEO)', type: 'textarea', placeholder: 'Highlight the impact of your recent activities and community engagements...' },
            ]
        },
        {
            key: 'partners', label: 'Partners Section Header', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Backed by Global Leaders...' },
            ]
        },
        {
            key: 'footer_cta', label: 'Bottom CTA Section', fields: [
                { key: 'title', label: 'Title', type: 'text', placeholder: 'Ready to make a difference?' },
                { key: 'text', label: 'Text Content', type: 'textarea' },
                { key: "img", label: "Background Image", type: "image" },
            ]
        }
    ],
    'our-impact': [
        {
            key: 'hero', label: 'Impact Hero', fields: [
                { key: 'hero_bg', label: 'Background Image', type: 'image' },
                { key: 'hero_label', label: 'Hero Small Label', type: 'text' },
                { key: 'hero_heading_white', label: 'Heading (White Text)', type: 'text' },
                { key: 'hero_heading_accent', label: 'Heading (Accent Text)', type: 'text' },
                { key: 'hero_description', label: 'Hero Description', type: 'textarea' },
                { key: 'hero_subline', label: 'Hero Subline (Bold)', type: 'text' },
            ]
        },
        {
            key: 'header', label: 'Page Header', fields: [
                { key: 'title', label: 'Title', type: 'text' },
                { key: 'subtitle', label: 'Subtitle', type: 'textarea' },
            ]
        },

        {
            key: 'approach', label: 'Our Approach (3 Pillars)', fields: [
                { key: 'approach_label', label: 'Section Label', type: 'text' },
                { key: 'approach_heading', label: 'Section Heading', type: 'text' },
                { key: 'approach_heading_accent', label: 'Heading Accent', type: 'text' },

                { key: 'p1_title', label: 'Pillar 1 Title', type: 'text' },
                { key: 'p1_body', label: 'Pillar 1 Body', type: 'textarea' },

                { key: 'p2_title', label: 'Pillar 2 Title', type: 'text' },
                { key: 'p2_body', label: 'Pillar 2 Body', type: 'textarea' },

                { key: 'p3_title', label: 'Pillar 3 Title', type: 'text' },
                { key: 'p3_body', label: 'Pillar 3 Body', type: 'textarea' },
            ]
        }
    ],
    'contact': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'title', label: 'Main Title', type: 'text', placeholder: 'Connect' },
                { key: 'subtitle', label: 'Subtitle', type: 'textarea', placeholder: 'Digital safety and financial empowerment...' }
            ]
        },
        {
            key: 'hero', label: 'Hero Visuals', fields: [
                { key: 'image', label: 'Hero Image', type: 'image' },
                { key: 'status_label', label: 'Status Badge Text', type: 'text', placeholder: 'Active Support' }
            ]
        },
        {
            key: 'social_card', label: 'Social Profile Card', fields: [
                { key: 'heading', label: 'Card Heading', type: 'text', placeholder: 'i-SUMAKSES' },
                { key: 'subheading', label: 'Card Username', type: 'text', placeholder: '@isumakses' },
                { key: 'description', label: 'Description', type: 'textarea' },
            ]
        },
        {
            key: 'cta_box', label: 'Partnership CTA Box', fields: [
                { key: 'label', label: 'Small Label', type: 'text', placeholder: 'PARTNERSHIP' },
                { key: 'title', label: 'CTA Title', type: 'text', placeholder: 'Build the future with us.' },
                { key: 'button_text', label: 'Button Text', type: 'text', placeholder: 'SEND PROPOSAL' },
                { key: 'image', label: 'Background Image', type: 'image' },
            ]
        }
    ],
    'about/overview': [
        {
            key: 'hero_visuals', label: 'Hero Image', fields: [
                { key: 'image', label: 'Main Background Image', type: 'image' }
            ]
        },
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
            key: 'footnote_title', label: 'Footnote Title', fields: [
                { key: 'text', label: 'Text', type: 'text', placeholder: 'Footnote title...' },
            ]
        },
        {
            key: 'footnote', label: 'Footnote Body', fields: [
                { key: 'text', label: 'Text', type: 'textarea', placeholder: 'Footnote text...' },
            ]
        },
        {
            key: 'focus_areas', label: 'Our Focus Areas (one per line)', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Digital Literacy Education\nOnline Safety & Security\n...' },
            ]
        },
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
            key: 'mission_achieve', label: 'Our Core Goals', fields: [
                { key: 'items', label: 'Items', type: 'list', placeholder: 'Promoting safe digital behavior\n...' },
            ]
        },
    ],
    'about/partners': [
        {
            key: 'header', label: 'Page Header', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Our Partners & Affiliations' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'We collaborate with global leaders...' },
            ]
        },
        {
            key: 'cta', label: 'Call to Action Block', fields: [
                { key: 'title', label: 'CTA Title', type: 'text', placeholder: 'Join the Ecosystem.' },
                { key: 'description', label: 'CTA Description', type: 'textarea', placeholder: 'Join our growing network...' },
            ]
        }
    ],
    'about/officers': [
        {
            key: 'header', label: 'Page Header', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Meet The Sakses Collective' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'Meet the dedicated individuals...' },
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
    'get-involved/invite-us': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Invite i-SUMAKSES' },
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
        },
        {
            key: 'form', label: 'Form Section', fields: [
                { key: 'title', label: 'Form Title', type: 'text', placeholder: 'Program Booking Form' },
            ]
        }
    ],
    'get-involved/support-us': [
        {
            key: 'header', label: 'Header Section', fields: [
                { key: 'heading', label: 'Heading', type: 'text', placeholder: 'Support our Initiatives' },
                { key: 'subheading', label: 'Subheading', type: 'textarea', placeholder: 'Partner with us through sponsorships...' },
            ]
        },
        {
            key: 'form', label: 'Form Section', fields: [
                { key: 'title', label: 'Form Title', type: 'text', placeholder: 'Support Inquiry Form' },
            ]
        }
    ],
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
    const [previewKey, setPreviewKey] = useState(0)

    const [isImagePickerOpen, setIsImagePickerOpen] = useState(false)
    const [activeImageField, setActiveImageField] = useState<{ sectionKey: string, fieldKey: string } | null>(null)

    const [title, setTitle] = useState('')
    const [slug, setSlug] = useState('')
    const [status, setStatus] = useState<Status>('draft')
    const [sectionData, setSectionData] = useState<Record<string, Record<string, unknown>>>({})
    const iframeRef = useRef<HTMLIFrameElement>(null)
    const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

    const handleIframeLoad = () => {
        if (!iframeRef.current) return
        try {
            const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow?.document
            if (!doc) return
            doc.addEventListener('click', (e) => {
                const target = e.target as HTMLElement
                if (target.tagName === 'A' || target.closest('a')) e.preventDefault()
            })
        } catch (err) {
            console.warn('Iframe access denied:', err)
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

    const scrollToSection = (key: string) => {
        sectionRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const handleSave = async () => {
        setIsSaving(true)
        setMessage(null)
        try {
            const sections = dataToSections(schema, sectionData)
            const input = { title, slug, status, sections }

            if (slugParams === 'home' && sectionData.stats) {
                const statsValue = {
                    online_reach: Number(sectionData.stats.online_reach) || 0,
                    socmed_followers: Number(sectionData.stats.socmed_followers) || 0,
                    youth_empowered: Number(sectionData.stats.youth_empowered) || 0,
                    programs_conducted: Number(sectionData.stats.programs_conducted) || 0,
                    schools_reached: Number(sectionData.stats.schools_reached) || 0,
                }
                const { error: settingsError } = await supabase.from('site_settings').upsert({ key: 'stats', value: statsValue })
                if (settingsError) console.error('Error syncing global stats:', settingsError)
            }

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
                setPreviewKey(k => k + 1)
                setTimeout(() => setMessage(null), 3000)
            }
        } catch (err: unknown) {
            const error = err as Error
            setMessage({ type: 'error', text: error.message || 'Failed to save.' })
        } finally {
            setIsSaving(false)
        }
    }

    const openImagePicker = (sectionKey: string, fieldKey: string) => {
        setActiveImageField({ sectionKey, fieldKey })
        setIsImagePickerOpen(true)
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full py-20">
                <div className="flex items-center gap-3 text-gray-400">
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Loading...
                </div>
            </div>
        )
    }

    const previewUrl = isNew ? null : `${WEBSITE_BASE_URL}/${slugParams === 'home' ? '' : slugParams}?preview=true`

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
            <MediaPickerModal open={isImagePickerOpen} onClose={() => setIsImagePickerOpen(false)} onSelect={(u) => activeImageField && updateField(activeImageField.sectionKey, activeImageField.fieldKey, u)} />

            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white shrink-0 gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <button onClick={() => router.push('/dashboard/pages')} className="text-gray-500 hover:text-gray-800 p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <div className="min-w-0">
                        <input value={title} onChange={e => { setTitle(e.target.value); markDirty() }} className="text-base font-semibold text-gray-900 bg-transparent border-none outline-none w-full truncate focus:ring-1 focus:ring-blue-200 rounded px-1" />
                        <p className="text-xs text-gray-400 font-mono px-1">/{slug}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => { setStatus(status === 'published' ? 'draft' : 'published'); markDirty() }} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${STATUS_STYLES[status]}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${status === 'published' ? 'bg-green-500' : 'bg-amber-500'}`} />
                        {status.toUpperCase()}
                    </button>
                    {isDirty && <span className="text-xs text-amber-600 font-medium px-2">Unsaved</span>}
                    {message && <span className={`text-xs font-medium px-2 ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{message.text}</span>}
                    <button onClick={handleSave} disabled={isSaving} className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 cursor-pointer">
                        {isSaving ? 'Saving…' : 'Save'}
                    </button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {!isNew && previewUrl ? (
                    <div className="flex-1 bg-gray-100 border-r border-gray-200 overflow-hidden relative group">
                        <div className="absolute top-2 left-3 text-[10px] font-black uppercase tracking-widest text-gray-400 z-10 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full shadow-sm">Live Preview</div>
                        <iframe key={previewKey} ref={iframeRef} src={previewUrl} onLoad={handleIframeLoad} className="w-full h-full border-none scale-[0.9] origin-top-left translate-x-4 translate-y-4" style={{ width: '111%', height: '111%' }} title="Preview" />
                    </div>
                ) : (
                    <div className="flex-1 bg-gray-50 border-r border-gray-200 flex items-center justify-center text-center p-12">
                        <div className="max-w-xs space-y-4">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center mx-auto text-gray-300"><FileText size={32} /></div>
                            <p className="text-sm font-semibold text-gray-900">Preview Unavailable</p>
                            <p className="text-xs text-gray-400">Save this page to initialize the live preview system.</p>
                        </div>
                    </div>
                )}

                <div className="w-[480px] shrink-0 flex flex-col overflow-hidden bg-white border-l border-gray-100">
                    {/* Secondary Navigation (TOC) */}
                    <div className="flex items-center gap-1.5 px-4 py-2 bg-gray-50 border-b border-gray-100 overflow-x-auto no-scrollbar">
                        {schema.map(s => (
                            <button
                                key={s.key}
                                onClick={() => scrollToSection(s.key)}
                                className="whitespace-nowrap px-2.5 py-1 rounded-md text-[10px] font-bold text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all uppercase tracking-wider cursor-pointer"
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 pb-32">
                        {isNew && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[.2em]">Route Path (Slug)</label>
                                <input value={slug} onChange={e => { setSlug(e.target.value); markDirty() }} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-mono focus:border-blue-500 focus:outline-none bg-gray-50" placeholder="e.g. products/latest" />
                            </div>
                        )}

                        {schema.map(section => (
                            <div key={section.key} ref={el => { sectionRefs.current[section.key] = el }} className="space-y-4 scroll-mt-20">
                                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                                    <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">{section.label}</h3>
                                    {section.key === 'stats' && (
                                        <button onClick={() => router.push('/dashboard/settings')} className="text-[10px] font-bold text-blue-600 hover:underline">Manage Global Stats ↗</button>
                                    )}
                                </div>
                                <div className="space-y-5">
                                    {section.fields.map(field => (
                                        <div key={field.key} className="space-y-1.5">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">{field.label}</label>
                                            {field.type === 'text' && <input value={getFieldValue(section.key, field.key)} onChange={e => updateField(section.key, field.key, e.target.value)} placeholder={field.placeholder} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none transition-all hover:border-gray-300" />}
                                            {field.type === 'textarea' && <textarea value={getFieldValue(section.key, field.key)} onChange={e => updateField(section.key, field.key, e.target.value)} placeholder={field.placeholder} rows={3} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none transition-all hover:border-gray-300 resize-none font-medium" />}
                                            {field.type === 'list' && <textarea value={getFieldValue(section.key, field.key)} onChange={e => updateField(section.key, field.key, e.target.value)} placeholder={field.placeholder} rows={5} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-mono focus:border-blue-500 focus:outline-none bg-gray-50" />}
                                            {field.type === 'image' && (
                                                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-dashed border-gray-200 group">
                                                    <div className="h-20 w-20 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex items-center justify-center shrink-0">
                                                        {getFieldValue(section.key, field.key) ? <Image src={getFieldValue(section.key, field.key)} alt={field.label} width={80} height={80} className="w-full h-full object-cover" unoptimized /> : <ImageIcon className="text-gray-200" />}
                                                    </div>
                                                    <div className="flex-1 min-w-0 space-y-2">
                                                        <input value={getFieldValue(section.key, field.key)} onChange={e => updateField(section.key, field.key, e.target.value)} className="w-full bg-transparent text-[11px] font-mono text-gray-500 border-none truncate focus:ring-0 p-0" placeholder="Image URL..." />
                                                        <button onClick={() => openImagePicker(section.key, field.key)} className="px-3 py-1.5 bg-white text-[10px] font-bold text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm transition-all uppercase tracking-wider cursor-pointer">Pick from Media</button>
                                                    </div>
                                                </div>
                                            )}
                                            {field.type === 'richtext' && <div className="rounded-xl border border-gray-200 overflow-hidden"><RichTextEditor value={getFieldValue(section.key, field.key)} onChange={h => updateField(section.key, field.key, h)} /></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
