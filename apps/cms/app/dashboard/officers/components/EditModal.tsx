'use client'

import React, { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import { SupabaseClient } from '@supabase/supabase-js'
import type { Officer, Department } from '@/src/lib/types'
import MediaPickerModal from './MediaPickerModal'
import { listDepartments } from '@/src/lib/db/departments'

type Props = {
    officer: Officer | null
    onClose: () => void
    supabase: SupabaseClient
    onSave: (updated: Officer) => void
    onDelete: (id: string) => void
}

export default function EditModal({ officer, onClose, supabase, onSave, onDelete }: Props) {
    const [form, setForm] = useState({ name: '', position: '', department_id: '' as string, hierarchy_tier: 1, sort_order: 1, status: 'published' as 'draft' | 'published' | 'archived' })
    const [departments, setDepartments] = useState<Department[]>([])
    const [photoPreview, setPhotoPreview] = useState('')
    const [photoFile, setPhotoFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [uploadError, setUploadError] = useState<string | null>(null)
    const [mediaPickerOpen, setMediaPickerOpen] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        listDepartments(supabase).then(({ data }) => {
            setDepartments(data || [])
        })
    }, [supabase])

    useEffect(() => {
        if (officer) {
            setForm({
                name: officer.name,
                position: officer.position,
                department_id: officer.department_id || '',
                hierarchy_tier: officer.hierarchy_tier || 1,
                sort_order: officer.sort_order,
                status: officer.status,
            })
            setPhotoPreview(officer.photo)
            setPhotoFile(null)
            setUploadError(null)
        }
    }, [officer])

    if (!officer) return null

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setPhotoFile(file)
            setPhotoPreview(URL.createObjectURL(file))
        }
    }

    const handleMediaPick = (url: string) => {
        setPhotoPreview(url)
        setPhotoFile(null)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setUploadError(null)

        let photoUrl = photoPreview

        if (photoFile) {
            setUploading(true)
            const ext = photoFile.name.split('.').pop()
            const path = `${Date.now()}.${ext}`
            const { data, error } = await supabase.storage
                .from('officers')
                .upload(path, photoFile, { upsert: true })

            if (error) {
                setUploadError(`Photo upload failed: ${error.message}`)
                setUploading(false)
                return
            }

            photoUrl = supabase.storage.from('officers').getPublicUrl(data.path).data.publicUrl
            setUploading(false)
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { department, ...cleanOfficer } = officer as any
        onSave({ ...cleanOfficer, ...form, photo: photoUrl } as Officer)
        onClose()
    }

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40" onClick={onClose} />
                <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-semibold text-gray-900">Edit Officer</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>

                    {uploadError && (
                        <div className="mb-4 rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                            {uploadError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Photo */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    {photoPreview ? (
                                        <Image src={photoPreview} alt="preview" width={64} height={64} className="object-cover w-full h-full" unoptimized />
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    )}
                                </div>
                                <div className="flex-1 flex flex-col gap-1.5">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                                        >
                                            Change photo
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setMediaPickerOpen(true)}
                                            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer inline-flex items-center gap-1"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            Media
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                                </div>
                            </div>
                        </div>

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Position */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                            <input
                                type="text"
                                required
                                value={form.position}
                                onChange={e => setForm(f => ({ ...f, position: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                            <select
                                required
                                value={form.department_id}
                                onChange={e => setForm(f => ({ ...f, department_id: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="" disabled>Select Department</option>
                                {departments.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Hierarchy Tier */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hierarchy Tier (Rank)</label>
                            <input
                                type="number"
                                min={1}
                                required
                                value={form.hierarchy_tier}
                                onChange={e => setForm(f => ({ ...f, hierarchy_tier: Number(e.target.value) }))}
                                placeholder="1 (Director), 2 (Deputy), etc."
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <p className="text-[10px] text-gray-400 mt-1">Lower numbers appear first within the department.</p>
                        </div>

                        {/* Status + Sort Order */}
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    value={form.status}
                                    onChange={e => setForm(f => ({ ...f, status: e.target.value as 'draft' | 'published' | 'archived' }))}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>
                            <div className="w-28">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
                                <input
                                    type="number"
                                    min={1}
                                    required
                                    value={form.sort_order}
                                    onChange={e => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                            <button
                                type="button"
                                onClick={() => { onDelete(officer.id); onClose() }}
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            >
                                Delete
                            </button>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-2"
                                >
                                    {uploading && (
                                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                    )}
                                    {uploading ? 'Uploading…' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <MediaPickerModal
                open={mediaPickerOpen}
                onClose={() => setMediaPickerOpen(false)}
                onSelect={handleMediaPick}
            />
        </>
    )
}
