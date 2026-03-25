'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { createClient } from '@repo/supabase/client'
import { listMedia, uploadMedia } from '@/src/lib/db/media'

interface MediaItem {
    id: string
    name: string
    url: string
    mime_type: string
    created_at: string
}

type Props = {
    open: boolean
    onClose: () => void
    onSelect: (url: string) => void
}

export default function MediaPickerModal({ open, onClose, onSelect }: Props) {
    const [items, setItems] = useState<MediaItem[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selected, setSelected] = useState<string | null>(null)
    const [uploading, setUploading] = useState(false)
    const fileInputRef = React.useRef<HTMLInputElement>(null)
    const supabase = createClient()

    useEffect(() => {
        if (!open) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLoading(true)
        setError(null)
        setSelected(null)
        listMedia(supabase).then(({ data, error }) => {
            if (error) setError(error.message)
            else setItems((data ?? []).filter(i => i.mime_type.startsWith('image/')) as MediaItem[])
            setLoading(false)
        })
    }, [open, supabase])

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        setError(null)
        const { error: uploadErr } = await uploadMedia(supabase, file)
        if (uploadErr) {
            setError(uploadErr.message || 'Upload failed')
        } else {
            // refresh items
            listMedia(supabase).then(({ data: itemsData, error: listErr }) => {
                if (listErr) setError(listErr.message)
                else {
                    const filtered = (itemsData ?? []).filter(i => i.mime_type.startsWith('image/')) as MediaItem[]
                    setItems(filtered)
                    // If successfully uploaded, select the first item (assuming it's the newest via sort)
                    if (filtered.length > 0) {
                        setSelected(filtered[0].url)
                    }
                }
            })
        }
        setUploading(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    if (!open) return null

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 flex flex-col max-h-[80vh]">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-base font-semibold text-gray-900">Pick from Media</h2>
                        <p className="text-xs text-gray-400 mt-0.5">Select an image or upload a new one</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleUpload}
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                            className="text-xs font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-md transition-colors disabled:opacity-50 border border-blue-200 cursor-pointer"
                        >
                            {uploading ? 'Uploading...' : 'Upload New'}
                        </button>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="overflow-y-auto flex-1 p-5">
                    {loading && (
                        <div className="flex items-center justify-center py-16 text-sm text-gray-400">
                            <svg className="h-5 w-5 animate-spin mr-2" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Loading media…
                        </div>
                    )}
                    {error && !loading && (
                        <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            Failed to load media: {error}
                        </div>
                    )}
                    {!loading && !error && items.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-sm font-medium">No images in media library</p>
                            <p className="text-xs mt-1">Upload images via the Media page first.</p>
                        </div>
                    )}
                    {!loading && !error && items.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                            {items.map(item => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setSelected(item.url)}
                                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-150 cursor-pointer focus:outline-none ${selected === item.url
                                            ? 'border-blue-500 ring-2 ring-blue-200'
                                            : 'border-transparent hover:border-gray-300'
                                        }`}
                                >
                                    <Image
                                        src={item.url}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                    {selected === item.url && (
                                        <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                                            <div className="rounded-full bg-blue-600 p-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        disabled={!selected}
                        onClick={() => { if (selected) { onSelect(selected); onClose() } }}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                        Use this image
                    </button>
                </div>
            </div>
        </div>
    )
}
