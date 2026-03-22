'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddButton from '../../components/AddButton'
import AddModal from './components/AddModal'
import EditModal from './components/EditModal'
import PartnerCard from './components/PartnerCard'
import { createClient } from '@repo/supabase/client'
import {
    listPartnersBySortOrder,
    createPartner,
    updatePartner,
    deletePartner,
} from '@/src/lib/db/partners'
import type { Partner } from '@/src/lib/types'

export default function PartnersPage() {
    const [partners, setPartners] = useState<Partner[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [mutationError, setMutationError] = useState<string | null>(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<Partner | null>(null)
    const supabase = createClient()

    const fetchPartners = async () => {
        setIsLoading(true)
        setLoadError(null)
        const { data, error } = await listPartnersBySortOrder(supabase)
        if (error) {
            setLoadError(error.message)
            setPartners([])
        } else {
            setPartners(data ?? [])
        }
        setIsLoading(false)
    }

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            setLoadError(null)
            const { data, error } = await listPartnersBySortOrder(supabase)
            if (!isMounted) return
            if (error) {
                setLoadError(error.message)
                setPartners([])
            } else {
                setPartners(data ?? [])
            }
            setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [])

    const handleAdd = async (input: Omit<Partner, 'id' | 'created_at' | 'updated_at'>) => {
        setMutationError(null)
        const { data, error } = await createPartner(supabase, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to add partner.')
            return
        }
        setPartners(prev => [...prev, data].sort((a, b) => a.sort_order - b.sort_order))
    }

    const handleSave = async (updated: Partner) => {
        setMutationError(null)
        const { id, created_at, updated_at, ...input } = updated
        const { data, error } = await updatePartner(supabase, id, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to update partner.')
            return
        }
        setPartners(prev =>
            prev.map(p => p.id === data.id ? data : p).sort((a, b) => a.sort_order - b.sort_order)
        )
    }

    const handleDelete = async (id: string) => {
        setMutationError(null)
        const { error } = await deletePartner(supabase, id)
        if (error) {
            setMutationError(error.message)
            return
        }
        setPartners(prev => prev.filter(p => p.id !== id))
    }

    return (
        <div className="space-y-6 mr-4">
            <div className="flex items-center justify-between gap-4 py-2">
                <Header title="Partners" description="Manage your organization's partners here." />
                <AddButton onClick={() => setAddOpen(true)} title='Partner' />
            </div>

            {loadError && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    Failed to load partners: {loadError}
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
                    Loading partners...
                </div>
            ) : partners.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8z" />
                    </svg>
                    <p className="text-sm font-medium">No partners yet</p>
                    <p className="text-xs mt-1">Click &quot;Add Partner&quot; to get started.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {partners.map(partner => (
                        <PartnerCard
                            key={partner.id}
                            partner={partner}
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
            <EditModal
                partner={editTarget}
                onClose={() => setEditTarget(null)}
                supabase={supabase}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </div>
    )
}