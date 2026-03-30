'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { createClient } from '@repo/supabase/client'
import { getSettingByKey, upsertSetting } from '@/src/lib/db/settings'

export default function FormsManagementPage() {
    const supabase = createClient()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    const [formUrls, setFormUrls] = useState({
        join_us: '',
        volunteer: '',
        partner_with_us: '',
        invite_us: '',
        support_us: ''
    })

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            const { data } = await getSettingByKey(supabase, 'form_urls')
            if (data && isMounted) {
                const val = data.value as Record<string, string>
                setFormUrls({
                    join_us: val.join_us || '',
                    volunteer: val.volunteer || '',
                    partner_with_us: val.partner_with_us || '',
                    invite_us: val.invite_us || val.book_us || '',
                    support_us: val.support_us || ''
                })
            }
            if (isMounted) setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [supabase])

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSaving(true)
        setMessage(null)

        try {
            await upsertSetting(supabase, 'form_urls', formUrls)
            setMessage({ type: 'success', text: 'Form URLs saved successfully.' })
            setTimeout(() => setMessage(null), 3000)
        } catch (err: unknown) {
            const error = err as Error
            setMessage({ type: 'error', text: error.message || 'Failed to save form URLs.' })
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="space-y-6 max-w-4xl pb-10 mr-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <Header title="Form URLs" description="Manage external registration and application links." />
                <button
                    form="forms-management-form"
                    type="submit"
                    disabled={isSaving || isLoading}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 min-w-[120px] shadow-sm cursor-pointer"
                >
                    {isSaving ? 'Saving...' : 'Save URLs'}
                </button>
            </div>

            {message && (
                <div className={`rounded-md border px-4 py-3 text-sm ${
                    message.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'
                }`}>
                    {message.text}
                </div>
            )}

            {isLoading ? (
                <div className="rounded-md border border-gray-200 px-4 py-6 text-sm text-gray-500 text-center animate-pulse">
                    Loading forms configuration...
                </div>
            ) : (
                <form id="forms-management-form" className="space-y-8" onSubmit={handleSave}>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-base font-semibold text-gray-900">Get Involved Forms</h3>
                            <p className="text-sm text-gray-500 mt-1">Links for buttons on the website&apos;s engagement pages.</p>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Join Us / Membership Link</label>
                                    <input
                                        type="url"
                                        value={formUrls.join_us}
                                        onChange={(e) => setFormUrls({ ...formUrls, join_us: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://forms.gle/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Volunteer Application Link</label>
                                    <input
                                        type="url"
                                        value={formUrls.volunteer}
                                        onChange={(e) => setFormUrls({ ...formUrls, volunteer: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://forms.gle/..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Partner With Us Link</label>
                                    <input
                                        type="url"
                                        value={formUrls.partner_with_us}
                                        onChange={(e) => setFormUrls({ ...formUrls, partner_with_us: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://forms.gle/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Invite Us Link</label>
                                    <input
                                        type="url"
                                        value={formUrls.invite_us}
                                        onChange={(e) => setFormUrls({ ...formUrls, invite_us: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://forms.gle/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Support Us Link</label>
                                    <input
                                        type="url"
                                        value={formUrls.support_us}
                                        onChange={(e) => setFormUrls({ ...formUrls, support_us: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://forms.gle/..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            )}
        </div>
    )
}
