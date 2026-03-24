'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddButton from '../../components/AddButton'
import AddModal from './components/AddModal'
import EditModal from './components/EditModal'
import FAQCard from './components/FAQCard'
import { createClient } from '@repo/supabase/client'
import {
    listFAQs,
    createFAQ,
    updateFAQ,
    deleteFAQ,
} from '@/src/lib/db/faqs'
import type { FAQ } from '@/src/lib/types'

export default function ContactFAQPage() {
    const [faqs, setFaqs] = useState<FAQ[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [mutationError, setMutationError] = useState<string | null>(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<FAQ | null>(null)
    const supabase = createClient()

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            setLoadError(null)
            const { data, error } = await listFAQs(supabase)
            if (!isMounted) return
            if (error) {
                setLoadError(error.message)
                setFaqs([])
            } else {
                setFaqs(data ?? [])
            }
            setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [])

    const handleAdd = async (input: Omit<FAQ, 'id' | 'created_at' | 'updated_at'>) => {
        setMutationError(null)
        const { data, error } = await createFAQ(supabase, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to add FAQ.')
            return
        }
        setFaqs(prev => [...prev, data].sort((a, b) => a.sort_order - b.sort_order))
    }

    const handleSave = async (updated: FAQ) => {
        setMutationError(null)
        const { id, created_at, updated_at, ...input } = updated
        const { data, error } = await updateFAQ(supabase, id, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to update FAQ.')
            return
        }
        setFaqs(prev =>
            prev.map(p => p.id === data.id ? data : p).sort((a, b) => a.sort_order - b.sort_order)
        )
    }

    const handleDelete = async (id: string) => {
        setMutationError(null)
        const { error } = await deleteFAQ(supabase, id)
        if (error) {
            setMutationError(error.message)
            return
        }
        setFaqs(prev => prev.filter(p => p.id !== id))
    }

    return (
        <div className="space-y-6 mr-4">
            <div className="flex items-center justify-between gap-4 py-2">
                <Header title="Contact & FAQ" description="Manage frequently asked questions." />
                <AddButton onClick={() => setAddOpen(true)} title='FAQ' />
            </div>

            {loadError && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    Failed to load FAQs: {loadError}
                </div>
            )}

            {mutationError && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 flex items-center justify-between">
                    <span>{mutationError}</span>
                    <button
                        onClick={() => setMutationError(null)}
                        className="ml-3 text-red-400 hover:text-red-600 cursor-pointer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            )}

            {isLoading ? (
                <div className="rounded-md border border-gray-200 px-4 py-6 text-sm text-gray-500">
                    Loading FAQs...
                </div>
            ) : faqs.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    <p className="text-sm font-medium">No FAQs yet</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {faqs.map(faq => (
                        <FAQCard
                            key={faq.id}
                            faq={faq}
                            onEdit={setEditTarget}
                        />
                    ))}
                </div>
            )}

            <AddModal
                open={addOpen}
                onClose={() => setAddOpen(false)}
                supabase={supabase}
                onAdd={handleAdd}
            />
            {editTarget && (
                <EditModal
                    faq={editTarget}
                    onClose={() => setEditTarget(null)}
                    supabase={supabase}
                    onSave={handleSave}
                    onDelete={handleDelete}
                />
            )}
        </div>
    )
}
