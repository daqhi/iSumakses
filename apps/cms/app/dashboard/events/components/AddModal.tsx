'use client'

import React, { useState } from 'react'
import { SupabaseClient } from '@supabase/supabase-js'
import type { Program, Status } from '@/src/lib/types'
import Image from 'next/image'
import MediaPickerModal from '../../partners/components/MediaPickerModal'

type Props = {
    open: boolean
    onClose: () => void
    supabase: SupabaseClient
    onAdd: (input: Omit<Program, 'id' | 'created_at' | 'updated_at'>) => Promise<void>
}

export default function AddModal({ open, onClose, supabase, onAdd }: Props) {
    const [title, setTitle] = useState('')
    const [slug, setSlug] = useState('')
    const [description, setDescription] = useState('')
    const [image, setImage] = useState('')
    const [location, setLocation] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [registrationLink, setRegistrationLink] = useState('')
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(true)
    const [statusOverride, setStatusOverride] = useState<'upcoming' | 'past' | ''>('')
    const [status, setStatus] = useState<Status>('draft')

    const [pickerOpen, setPickerOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    if (!open) return null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!title.trim() || !slug.trim() || !startDate || !endDate) {
            setError('Title, slug, start date, and end date are required.')
            return
        }

        setIsSubmitting(true)
        try {
            await onAdd({
                title: title.trim(),
                slug: slug.trim(),
                description: description.trim(),
                image: image.trim(),
                location: location.trim(),
                start_date: new Date(startDate).toISOString(),
                end_date: new Date(endDate).toISOString(),
                registration_link: isRegistrationOpen ? registrationLink.trim() : '',
                is_registration_open: isRegistrationOpen,
                status_override: statusOverride === '' ? null : statusOverride,
                status
            })
            // Reset form
            setTitle('')
            setSlug('')
            setDescription('')
            setImage('')
            setLocation('')
            setStartDate('')
            setEndDate('')
            setRegistrationLink('')
            setIsRegistrationOpen(true)
            setStatusOverride('')
            setStatus('draft')
            onClose()
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const generateSlug = (text: string) => {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Add New Event</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Create a new program or event</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Body Elements */}
                <div className="overflow-y-auto p-6">
                    {error && (
                        <div className="mb-6 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}
                    
                    <form id="add-event-form" onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => {
                                        setTitle(e.target.value)
                                        if (!slug) setSlug(generateSlug(e.target.value))
                                    }}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    placeholder="e.g. Financial Literacy Workshop"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Slug <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    required
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow font-mono text-gray-600"
                                    placeholder="e.g. financial-literacy-workshop"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow resize-none"
                                placeholder="Write a short description of the program..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image</label>
                            <div className="flex items-start gap-4">
                                {image ? (
                                    <div className="relative h-24 w-40 rounded-lg border border-gray-200 overflow-hidden bg-gray-50 flex-shrink-0">
                                        <Image src={image} alt="Preview" fill className="object-cover" unoptimized />
                                        <button
                                            type="button"
                                            onClick={() => setImage('')}
                                            className="absolute top-1 right-1 bg-white/90 text-gray-600 hover:text-red-600 rounded-full p-1 shadow-sm transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="h-24 w-40 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 flex-shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span className="text-xs">No image</span>
                                    </div>
                                )}
                                <div className="flex-1 flex flex-col gap-2 justify-center h-24">
                                    <button
                                        type="button"
                                        onClick={() => setPickerOpen(true)}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors w-fit"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        Select from Media
                                    </button>
                                    <p className="text-xs text-gray-500">Pick an image from the media library to use as the cover for this event.</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date & Time <span className="text-red-500">*</span></label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time <span className="text-red-500">*</span></label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    placeholder="e.g. Quezon City or Zoom"
                                />
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <div className="flex items-center justify-between mb-3">
                                    <label className="block text-sm font-medium text-gray-700">Registration Status</label>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            className="sr-only peer" 
                                            checked={isRegistrationOpen} 
                                            onChange={(e) => setIsRegistrationOpen(e.target.checked)} 
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        <span className="ml-3 text-sm font-medium text-gray-900">{isRegistrationOpen ? 'Open' : 'Closed'}</span>
                                    </label>
                                </div>
                                
                                {isRegistrationOpen ? (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Registration Link</label>
                                        <input
                                            type="url"
                                            value={registrationLink}
                                            onChange={(e) => setRegistrationLink(e.target.value)}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white transition-shadow"
                                            placeholder="e.g. https://forms.gle/..."
                                        />
                                        <p className="mt-2 text-xs text-gray-500">Leaving this empty or closing registration will display 'Coming Soon' to users.</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 italic">Registration is closed. Users will see 'Coming Soon' or 'Registration Closed'.</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 pt-2 pb-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status Override</label>
                                <select
                                    value={statusOverride}
                                    onChange={(e) => setStatusOverride(e.target.value as any)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow bg-white"
                                >
                                    <option value="">Auto (based on date)</option>
                                    <option value="upcoming">Force Upcoming</option>
                                    <option value="past">Force Past</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Visibility Status</label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as Status)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow bg-white"
                                >
                                    <option value="draft">Draft (Hidden)</option>
                                    <option value="published">Published (Visible)</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="add-event-form"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 min-w-[100px]"
                    >
                        {isSubmitting ? (
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            'Add Event'
                        )}
                    </button>
                </div>
            </div>

            <MediaPickerModal
                open={pickerOpen}
                onClose={() => setPickerOpen(false)}
                onSelect={setImage}
            />
        </div>
    )
}
