'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { createClient } from '@repo/supabase/client'
import { getSettingByKey, upsertSetting } from '@/src/lib/db/settings'

type NavItem = {
    id: string
    label: string
    url: string
    subItems: { id: string; label: string; url: string }[]
}

export default function NavigationPage() {
    const supabase = createClient()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
    const [items, setItems] = useState<NavItem[]>([])

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            const { data } = await getSettingByKey(supabase, 'navigation')
            if (data && isMounted) {
                setItems(data.value.items || [])
            } else if (isMounted) {
                // Default structure if empty
                setItems([
                    { id: '1', label: 'Home', url: '/', subItems: [] },
                    { 
                        id: '2', label: 'About', url: '/about', 
                        subItems: [
                            { id: '2-1', label: 'History', url: '/about/history' },
                            { id: '2-2', label: 'Officers', url: '/about/officers' },
                            { id: '2-3', label: 'Partners', url: '/about/partners' }
                        ]
                    },
                    { 
                        id: '3', label: 'Programs', url: '/programs', 
                        subItems: [
                            { id: '3-1', label: 'Upcoming', url: '/programs/upcoming' },
                            { id: '3-2', label: 'Past', url: '/programs/past' }
                        ]
                    },
                    { id: '4', label: 'Contact', url: '/contact', subItems: [] }
                ])
            }
            if (isMounted) setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [])

    const handleSave = async () => {
        setIsSaving(true)
        setMessage(null)

        try {
            await upsertSetting(supabase, 'navigation', { items })
            setMessage({ type: 'success', text: 'Navigation saved successfully.' })
            setTimeout(() => setMessage(null), 3000)
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to save navigation.' })
        } finally {
            setIsSaving(false)
        }
    }

    const generateId = () => Math.random().toString(36).substring(2, 9)

    const addMainItem = () => {
        setItems([...items, { id: generateId(), label: 'New Link', url: '/', subItems: [] }])
    }

    const updateMainItem = (id: string, field: keyof NavItem, value: string) => {
        setItems(items.map(it => it.id === id ? { ...it, [field]: value } : it))
    }

    const removeMainItem = (id: string) => {
        if (window.confirm('Delete this main menu item?')) {
            setItems(items.filter(it => it.id !== id))
        }
    }

    const addSubItem = (parentId: string) => {
        setItems(items.map(it => {
            if (it.id === parentId) {
                return { ...it, subItems: [...it.subItems, { id: generateId(), label: 'New Sublink', url: '/' }] }
            }
            return it
        }))
    }

    const updateSubItem = (parentId: string, subId: string, field: 'label' | 'url', value: string) => {
        setItems(items.map(it => {
            if (it.id === parentId) {
                return {
                    ...it,
                    subItems: it.subItems.map(sub => sub.id === subId ? { ...sub, [field]: value } : sub)
                }
            }
            return it
        }))
    }

    const removeSubItem = (parentId: string, subId: string) => {
        setItems(items.map(it => {
            if (it.id === parentId) {
                return { ...it, subItems: it.subItems.filter(sub => sub.id !== subId) }
            }
            return it
        }))
    }

    return (
        <div className="space-y-6 max-w-4xl pb-10 mr-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <Header title="Navigation Menu" description="Build and re-order your website's main navigation structure." />
                <button
                    onClick={handleSave}
                    disabled={isSaving || isLoading}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 min-w-[140px] shadow-sm cursor-pointer"
                >
                    {isSaving ? 'Saving...' : 'Save Navigation'}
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
                    Loading navigation...
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-base font-semibold text-gray-900">Menu items</h3>
                            <button 
                                onClick={addMainItem}
                                className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                </svg>
                                Add Main Link
                            </button>
                        </div>
                        
                        {items.length === 0 ? (
                            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
                                <p className="text-gray-500 text-sm">No navigation items yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {items.map((item, index) => (
                                    <div key={item.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                        {/* Main item row */}
                                        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                                            <div className="font-mono text-gray-400 text-xs px-2 select-none">#{index + 1}</div>
                                            <input 
                                                value={item.label}
                                                onChange={(e) => updateMainItem(item.id, 'label', e.target.value)}
                                                className="w-full sm:w-1/3 rounded border border-gray-300 px-2.5 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                                placeholder="Label (e.g. Home)"
                                            />
                                            <input 
                                                value={item.url}
                                                onChange={(e) => updateMainItem(item.id, 'url', e.target.value)}
                                                className="w-full sm:w-1/3 rounded border border-gray-300 px-2.5 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none font-mono text-gray-600"
                                                placeholder="URL (e.g. /)"
                                            />
                                            <div className="flex gap-2 ml-auto">
                                                <button 
                                                    onClick={() => addSubItem(item.id)}
                                                    className="px-3 py-1.5 text-xs font-medium bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-50 cursor-pointer"
                                                >
                                                    + Sublink
                                                </button>
                                                <button 
                                                    onClick={() => removeMainItem(item.id)}
                                                    className="p-1.5 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                                                    title="Delete"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Nested subitems */}
                                        {item.subItems.length > 0 && (
                                            <div className="mt-4 pl-10 space-y-3">
                                                {item.subItems.map(subItem => (
                                                    <div key={subItem.id} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center relative">
                                                        <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-4 border-b-2 border-l-2 border-gray-300 h-6 rounded-bl"></div>
                                                        <input 
                                                            value={subItem.label}
                                                            onChange={(e) => updateSubItem(item.id, subItem.id, 'label', e.target.value)}
                                                            className="w-full sm:w-1/3 text-sm border-b border-gray-300 bg-transparent px-1 py-1 focus:border-blue-500 outline-none"
                                                            placeholder="Sub label"
                                                        />
                                                        <input 
                                                            value={subItem.url}
                                                            onChange={(e) => updateSubItem(item.id, subItem.id, 'url', e.target.value)}
                                                            className="w-full sm:w-1/3 text-sm border-b border-gray-300 bg-transparent px-1 py-1 focus:border-blue-500 outline-none font-mono text-gray-600"
                                                            placeholder="Sub URL (/path)"
                                                        />
                                                        <button 
                                                            onClick={() => removeSubItem(item.id, subItem.id)}
                                                            className="p-1 text-gray-400 hover:text-red-600 transition-colors ml-auto sm:ml-0 cursor-pointer"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
