'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddButton from '../../components/AddButton'
import AddModal from './components/AddModal'
import EditModal from './components/EditModal'
import OfficerCard from './components/OfficerCard'
import { createClient } from '@repo/supabase/client'
import {
    listOfficersBySortOrder,
    createOfficer,
    updateOfficer,
    deleteOfficer,
} from '@/src/lib/db/officers'
import DepartmentsManagement from './components/DepartmentsManagement'
import type { Officer, Department } from '@/src/lib/types'

export default function OfficersPage() {
    const [officers, setOfficers] = useState<Officer[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [mutationError, setMutationError] = useState<string | null>(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<Officer | null>(null)
    const [refreshKey, setRefreshKey] = useState(0)
    const supabase = createClient()

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            setLoadError(null)
            const { data, error } = await listOfficersBySortOrder(supabase)
            if (!isMounted) return
            if (error) {
                setLoadError(error.message)
                setOfficers([])
            } else {
                setOfficers(data ?? [])
            }
            setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [supabase, refreshKey])

    const handleAdd = async (input: Omit<Officer, 'id' | 'created_at' | 'updated_at' | 'department'>) => {
        setMutationError(null)
        const { data, error } = await createOfficer(supabase, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to add officer.')
            return
        }
        setRefreshKey(prev => prev + 1) // Refresh to apply reordering shifts
    }

    const handleSave = async (updated: Officer) => {
        setMutationError(null)
        const { id, ...input } = updated as Officer
        const { data, error } = await updateOfficer(supabase, id, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to update officer.')
            return
        }
        setRefreshKey(prev => prev + 1) // Refresh to apply reordering shifts
    }

    const handleDelete = async (id: string) => {
        setMutationError(null)
        const { error } = await deleteOfficer(supabase, id)
        if (error) {
            setMutationError(error.message)
            return
        }
        setRefreshKey(prev => prev + 1) // Refresh to apply reordering shifts
    }

    // Grouping logic
    const grouped: Record<string, { department: Department; members: Officer[] }> = {}
    const unassigned: Officer[] = []

    officers.forEach(o => {
        if (o.department) {
            if (!grouped[o.department.id]) {
                grouped[o.department.id] = { department: o.department, members: [] }
            }
            grouped[o.department.id].members.push(o)
        } else {
            unassigned.push(o)
        }
    })

    // Sort the groups by department.sort_order
    const sortedGroups = Object.values(grouped).sort((a, b) => (a.department.sort_order || 0) - (b.department.sort_order || 0))

    return (
        <div className="space-y-6 mr-4 pb-20">
            <div className="flex items-center justify-between gap-4 py-2">
                <Header title="Officers" description="Manage your organization's officers here. Sort by Department and Rank." />
                <AddButton onClick={() => setAddOpen(true)} title='Officer' />
            </div>

            <DepartmentsManagement 
                supabase={supabase} 
                onUpdate={() => setRefreshKey(prev => prev + 1)} 
            />

            {loadError && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    Failed to load officers: {loadError}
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
                    Loading officers...
                </div>
            ) : officers.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8z" />
                    </svg>
                    <p className="text-sm font-medium">No officers yet</p>
                    <p className="text-xs mt-1">Click &quot;Add Officer&quot; to get started.</p>
                </div>
            ) : (
                <div className="space-y-12">
                    {sortedGroups.map(({ department, members }) => (
                        <section key={department.id} className="space-y-4">
                            <div className="flex items-center gap-3">
                                <h3 className="text-base font-bold text-gray-800 uppercase tracking-wider">{department.name}</h3>
                                <div className="h-px flex-1 bg-gray-100" />
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {members.map(officer => (
                                    <OfficerCard
                                        key={officer.id}
                                        officer={officer}
                                        onEdit={setEditTarget}
                                    />
                                ))}
                            </div>
                        </section>
                    ))}

                    {unassigned.length > 0 && (
                        <section className="space-y-4">
                            <div className="flex items-center gap-3">
                                <h3 className="text-base font-bold text-gray-500 uppercase tracking-wider">Unassigned</h3>
                                <div className="h-px flex-1 bg-gray-100" />
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {unassigned.map(officer => (
                                    <OfficerCard
                                        key={officer.id}
                                        officer={officer}
                                        onEdit={setEditTarget}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            )}

            <AddModal
                open={addOpen}
                onClose={() => setAddOpen(false)}
                supabase={supabase}
                onAdd={handleAdd}
            />
            <EditModal
                key={editTarget?.id || 'none'}
                officer={editTarget}
                onClose={() => setEditTarget(null)}
                supabase={supabase}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </div>
    )
}
