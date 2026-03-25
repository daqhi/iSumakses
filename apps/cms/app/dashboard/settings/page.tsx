'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { createClient } from '@repo/supabase/client'
import { getSettingByKey, upsertSetting } from '@/src/lib/db/settings'

export default function SettingsPage() {
    const supabase = createClient()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    // Form states
    const [contact, setContact] = useState({
        email: '',
        phone: '',
        address: ''
    })
    const [socials, setSocials] = useState({
        facebook: '',
        instagram: '',
        tiktok: ''
    })
    const [stats, setStats] = useState({
        online_reach: 338000,
        socmed_followers: 1600,
        youth_empowered: 400,
        programs_conducted: 12,
        schools_reached: 12,
    })
    const [footer, setFooter] = useState({
        tagline: '',
        copyright: ''
    })

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)

            // Load contact settings
            const { data: contactData } = await getSettingByKey(supabase, 'contact')
            if (contactData && isMounted) {
                const val = contactData.value as Record<string, string>;
                setContact({
                    email: val.email || '',
                    phone: val.phone || '',
                    address: val.address || ''
                })
            }

            // Load socials settings
            const { data: socialsData } = await getSettingByKey(supabase, 'socials')
            if (socialsData && isMounted) {
                const val = socialsData.value as Record<string, string>;
                setSocials({
                    facebook: val.facebook || '',
                    instagram: val.instagram || '',
                    tiktok: val.tiktok || ''
                })
            }

            // Load stats settings
            const { data: statsData } = await getSettingByKey(supabase, 'stats')
            if (statsData && isMounted) {
                const val = statsData.value as Record<string, number>;
                setStats({
                    online_reach: statsData.value.online_reach || 0,
                    socmed_followers: statsData.value.socmed_followers || 0,
                    youth_empowered: statsData.value.youth_empowered || 0,
                    programs_conducted: statsData.value.programs_conducted || 0,
                    schools_reached: statsData.value.schools_reached || 0
                })
            }

            // Load footer settings
            const { data: footerData } = await getSettingByKey(supabase, 'footer')
            if (footerData && isMounted) {
                const val = footerData.value as Record<string, string>;
                setFooter({
                    tagline: val.tagline || '',
                    copyright: val.copyright || ''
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
            await Promise.all([
                upsertSetting(supabase, 'contact', contact),
                upsertSetting(supabase, 'socials', socials),
                upsertSetting(supabase, 'stats', stats),
                upsertSetting(supabase, 'footer', footer),
            ])
            setMessage({ type: 'success', text: 'Settings saved successfully.' })

            // Clear success message after 3 seconds
            setTimeout(() => setMessage(null), 3000)
        } catch (err: unknown) {
            setMessage({ type: 'error', text: (err as Error).message || 'Failed to save settings.' })
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="space-y-6 max-w-4xl pb-10 mr-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <Header title="Site Settings" description="Manage global configuration for your website." />
                <button
                    onClick={handleSave}
                    disabled={isSaving || isLoading}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 min-w-[120px] shadow-sm cursor-pointer"
                >
                    {isSaving ? 'Saving...' : 'Save All Settings'}
                </button>
            </div>

            {message && (
                <div className={`rounded-md border px-4 py-3 text-sm ${message.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'
                    }`}>
                    {message.text}
                </div>
            )}

            {isLoading ? (
                <div className="rounded-md border border-gray-200 px-4 py-6 text-sm text-gray-500 text-center animate-pulse">
                    Loading settings...
                </div>
            ) : (
                <form id="settings-form" className="space-y-8" onSubmit={handleSave}>

                    {/* Contact Settings */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-base font-semibold text-gray-900">Contact Information</h3>
                            <p className="text-sm text-gray-500 mt-1">Displayed on the Contact and Footer pages.</p>
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        value={contact.email}
                                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="contact@isumakses.org"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="text"
                                        value={contact.phone}
                                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="+1 (234) 567-890"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Physical Address</label>
                                <textarea
                                    value={contact.address}
                                    onChange={(e) => setContact({ ...contact, address: e.target.value })}
                                    rows={2}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow resize-none"
                                    placeholder="Tibanga, Iligan City 9200, Philippines"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Socials Settings */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-base font-semibold text-gray-900">Social Media Links</h3>
                            <p className="text-sm text-gray-500 mt-1">Full URLs to your organization&apos;s social profiles.</p>
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                                    <input
                                        type="url"
                                        value={socials.facebook}
                                        onChange={(e) => setSocials({ ...socials, facebook: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://facebook.com/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                                    <input
                                        type="url"
                                        value={socials.instagram}
                                        onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://instagram.com/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">TikTok URL</label>
                                    <input
                                        type="url"
                                        value={socials.tiktok}
                                        onChange={(e) => setSocials({ ...socials, tiktok: e.target.value })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                        placeholder="https://tiktok.com/@..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Settings */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-base font-semibold text-gray-900">Homepage Statistics</h3>
                            <p className="text-sm text-gray-500 mt-1">These numbers power the animated counters on the landing page.</p>
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Online Reach Through Digital Awareness Campaigns</label>
                                    <input
                                        type="number"
                                        value={stats.online_reach}
                                        onChange={(e) => setStats({...stats, online_reach: parseInt(e.target.value) || 0})}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Social Media Followers</label>
                                    <input
                                        type="number"
                                        value={stats.socmed_followers}
                                        onChange={(e) => setStats({...stats, socmed_followers: parseInt(e.target.value) || 0})}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Youth Empowered</label>
                                    <input
                                        type="number"
                                        value={stats.youth_empowered}
                                        onChange={(e) => setStats({...stats, youth_empowered: parseInt(e.target.value) || 0})}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Programs Conducted</label>
                                    <input
                                        type="number"
                                        value={stats.programs_conducted}
                                        onChange={(e) => setStats({...stats, programs_conducted: parseInt(e.target.value) || 0})}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Schools Reached</label>
                                    <input
                                        type="number"
                                        value={stats.schools_reached}
                                        onChange={(e) => setStats({...stats, schools_reached: parseInt(e.target.value) || 0})}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    />
                                </div>
                            
                            </div>
                        </div>
                    </div>

                    {/* Footer Settings */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-base font-semibold text-gray-900">Footer</h3>
                            <p className="text-sm text-gray-500 mt-1">Customize the footer tagline and copyright text.</p>
                        </div>
                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                                <input
                                    type="text"
                                    value={footer.tagline}
                                    onChange={(e) => setFooter({ ...footer, tagline: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    placeholder="Empowering youth to become digitally smart..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Copyright Text <span className="text-gray-400 font-normal">(leave blank to auto-generate)</span></label>
                                <input
                                    type="text"
                                    value={footer.copyright}
                                    onChange={(e) => setFooter({ ...footer, copyright: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                    placeholder="© 2025 iSumakses. All rights reserved."
                                />
                            </div>
                        </div>
                    </div>
                </form>
            )}
        </div>
    )
}
