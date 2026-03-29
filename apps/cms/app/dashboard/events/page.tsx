'use client'

import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddButton from '../../components/AddButton'
import AddModal from './components/AddModal'
import EditModal from './components/EditModal'
import EventCard from './components/EventCard'
import { createClient } from '@repo/supabase/client'
import {
    listPrograms,
    createProgram,
    updateProgram,
    deleteProgram,
} from '@/src/lib/db/programs'
import type { Program } from '@/src/lib/types'

export default function EventsPage() {
    const [programs, setPrograms] = useState<Program[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [mutationError, setMutationError] = useState<string | null>(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<Program | null>(null)
    const supabase = createClient()

    useEffect(() => {
        let isMounted = true

        const load = async () => {
            setIsLoading(true)
            setLoadError(null)
            const { data, error } = await listPrograms(supabase)
            if (!isMounted) return
            if (error) {
                setLoadError(error.message)
                setPrograms([])
            } else {
                setPrograms(data ?? [])
            }
            setIsLoading(false)
        }

        load()
        return () => { isMounted = false }
    }, [supabase])

    const handleAdd = async (input: Omit<Program, 'id' | 'created_at' | 'updated_at'>) => {
        setMutationError(null)
        const { data, error } = await createProgram(supabase, input)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to add event.')
            return
        }
        setPrograms(prev => [...prev, data].sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime()))
        setAddOpen(false)
    }

    const handleSaveEdit = async (updated: Program) => {
        setMutationError(null)
        const { id, ...updatedData } = updated
        const { data, error } = await updateProgram(supabase, id, updatedData)
        if (error || !data) {
            setMutationError(error?.message ?? 'Failed to update event.')
            return
        }
        setPrograms(prev =>
            prev.map(p => p.id === data.id ? data : p).sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
        )
        setEditTarget(null)
    }

    const handleDelete = async (id: string) => {
        setMutationError(null)
        const { error } = await deleteProgram(supabase, id)
        if (error) {
            setMutationError(error.message)
            return
        }
        setPrograms(prev => prev.filter(p => p.id !== id))
        setEditTarget(null)
    }

    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming')
    const now = new Date().toISOString()

    const filteredPrograms = programs.filter(p => {
        if (activeTab === 'past') {
            if (p.status_override === 'past') return true
            if (p.status_override === 'upcoming') return false
            return (p.end_date || p.start_date) < now
        } else {
            if (p.status_override === 'upcoming') return true
            if (p.status_override === 'past') return false
            return (p.end_date || p.start_date) >= now
        }
    })

    return (
        <div className="space-y-6 mr-4 pb-12">
            <div className="flex items-center justify-between gap-4 py-2">
                <Header title="Events" description="Manage programs and event registrations." />
                <AddButton onClick={() => setAddOpen(true)} title='Event' />
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`px-6 py-3 text-sm font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${activeTab === 'upcoming'
                            ? 'border-color2 text-color2 bg-color2/5'
                            : 'border-transparent text-gray-400 hover:text-gray-600'
                        }`}
                >
                    Upcoming ({programs.filter(p => {
                        if (p.status_override === 'upcoming') return true
                        if (p.status_override === 'past') return false
                        return (p.end_date || p.start_date) >= now
                    }).length})
                </button>
                <button
                    onClick={() => setActiveTab('past')}
                    className={`px-6 py-3 text-sm font-black tracking-widest uppercase transition-all border-b-2 cursor-pointer ${activeTab === 'past'
                            ? 'border-color2 text-color2 bg-color2/5'
                            : 'border-transparent text-gray-400 hover:text-gray-600'
                        }`}
                >
                    Past ({programs.filter(p => {
                        if (p.status_override === 'past') return true
                        if (p.status_override === 'upcoming') return false
                        return (p.end_date || p.start_date) < now
                    }).length})
                </button>
            </div>

            {loadError && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    Failed to load events: {loadError}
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
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            )}

            {isLoading ? (
                <div className="rounded-md border border-gray-200 px-4 py-6 text-sm text-gray-500">
                    Loading events...
                </div>
            ) : filteredPrograms.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-24 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm font-bold uppercase tracking-widest">No {activeTab} events</p>
                    <p className="text-xs mt-2 opacity-60">Events you create will appear here based on their dates.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                    {filteredPrograms.sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()).map(program => (
                        <EventCard
                            key={program.id}
                            program={program}
                            onEdit={setEditTarget}
                            onDelete={(p) => handleDelete(p.id)}
                        />
                    ))}
                </div>
            )}

            <AddModal
                open={addOpen}
                onClose={() => setAddOpen(false)}
                onAdd={handleAdd}
            />
            {editTarget && (
                <EditModal
                    program={editTarget}
                    onClose={() => setEditTarget(null)}
                    onSave={handleSaveEdit}
                    onDelete={handleDelete}
                />
            )}
        </div>
    )
}
