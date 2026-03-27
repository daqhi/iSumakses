'use client'

import React, { useState, useEffect } from 'react'
import type { Program, Status } from '@/src/lib/types'
import Image from 'next/image'
import MediaPickerModal from '../../partners/components/MediaPickerModal'

type Props = {
    program: Program
    onClose: () => void
    onSave: (updated: Program) => Promise<void>
    onDelete: (id: string) => Promise<void>
}

export default function EditModal({ program, onClose, onSave, onDelete }: Props) {
    const [title, setTitle] = useState(program.title)
    const [slug, setSlug] = useState(program.slug)
    const [participantNum, setParticipantNum] = useState(program.participant_num || '')
    const [description, setDescription] = useState(program.description)
    const [image, setImage] = useState(program.image)
    const [location, setLocation] = useState(program.location)
    const [startDate, setStartDate] = useState(program.start_date.substring(0, 16))
    const [endDate, setEndDate] = useState(program.end_date ? program.end_date.substring(0, 16) : '')
    const [registrationLink, setRegistrationLink] = useState(program.registration_link)
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(program.is_registration_open ?? true)
    const [statusOverride, setStatusOverride] = useState<'upcoming' | 'past' | ''>(program.status_override || '')
    const [status, setStatus] = useState<Status>(program.status)

    const [pickerOpen, setPickerOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const fileInputRef = React.useRef<HTMLInputElement>(null)

    useEffect(() => {
        setTitle(program.title)
        setSlug(program.slug)
        setParticipantNum(program.participant_num || '')
        setDescription(program.description)
        setImage(program.image)
        setLocation(program.location)
        setStartDate(program.start_date ? new Date(program.start_date).toISOString().substring(0, 16) : '')
        setEndDate(program.end_date ? new Date(program.end_date).toISOString().substring(0, 16) : '')
        setRegistrationLink(program.registration_link)
        setIsRegistrationOpen(program.is_registration_open ?? true)
        setStatusOverride(program.status_override || '')
        setStatus(program.status)
        setError(null)
    }, [program])

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        setError(null)
        try {
            const { createClient } = await import('@repo/supabase/client')
            const { uploadMedia } = await import('@/src/lib/db/media')
            const supabase = createClient()
            const { data, error: uploadErr } = await uploadMedia(supabase, file)
            if (uploadErr) throw uploadErr
            if (data?.url) setImage(data.url)
        } catch (err: unknown) {
            setError((err as Error).message || 'Failed to upload image.')
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) fileInputRef.current.value = ''
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!title.trim() || !startDate) {
            setError('Title and start date are required.')
            return
        }

        setIsSubmitting(true)
        try {
            await onSave({
                ...program,
                title: title.trim(),
                slug: slug.trim() || generateSlug(title.trim()),
                participant_num: participantNum === '' ? null : Number(participantNum),
                description: description.trim(),
                image: image.trim(),
                location: location.trim(),
                start_date: new Date(startDate).toISOString(),
                end_date: endDate ? new Date(endDate).toISOString() : null,
                registration_link: isRegistrationOpen ? registrationLink.trim() : '',
                is_registration_open: isRegistrationOpen,
                status_override: statusOverride === '' ? null : statusOverride,
                status
            })
            onClose()
        } catch (err: unknown) {
            setError((err as Error).message || 'An unexpected error occurred while saving.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDeleteClick = async () => {
        if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
            return
        }

        setIsDeleting(true)
        setError(null)
        try {
            await onDelete(program.id)
            onClose()
        } catch (err: unknown) {
            setError((err as Error).message || 'An unexpected error occurred while deleting.')
            setIsDeleting(false)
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
                        <h2 className="text-lg font-semibold text-gray-900">Edit Event</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Update program details</p>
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

                    <form id="edit-event-form" onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Participants</label>
                                <input
                                    type="number"
                                    value={participantNum}
                                    onChange={(e) => setParticipantNum(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow font-mono text-gray-600"
                                    min="0"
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
                                    <div className="flex flex-wrap gap-2">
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
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            ref={fileInputRef}
                                            onChange={handleFileUpload}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={isUploading}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 font-medium shadow-sm ring-1 ring-gray-300 ring-inset hover:bg-gray-100 transition-colors w-fit"
                                        >
                                            {isUploading ? (
                                                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                            ) : (
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                                </svg>
                                            )}
                                            {isUploading ? 'Uploading...' : 'Upload from PC'}
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-500">Pick an image from the media library or upload a new one from your computer.</p>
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
                                <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time</label>
                                <input
                                    type="datetime-local"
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
                                        />
                                        <p className="mt-2 text-xs text-gray-500">Leaving this empty or closing registration will display &apos;Coming Soon&apos; to users.</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 italic">Registration is closed. Users will see &apos;Coming Soon&apos; or &apos;Registration Closed&apos;.</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 pt-2 pb-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status Override</label>
                                <select
                                    value={statusOverride}
                                    onChange={(e) => setStatusOverride(e.target.value as 'upcoming' | 'past' | '')}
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
                <div className="flex justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                    <button
                        type="button"
                        onClick={handleDeleteClick}
                        disabled={isDeleting || isSubmitting}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 transition-colors disabled:opacity-50"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete Event'}
                    </button>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting || isDeleting}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            form="edit-event-form"
                            disabled={isSubmitting || isDeleting}
                            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 min-w-[100px]"
                        >
                            {isSubmitting ? (
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                'Save Changes'
                            )}
                        </button>
                    </div>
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
