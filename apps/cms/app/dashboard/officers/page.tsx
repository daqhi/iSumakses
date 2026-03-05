'use client'

import React, { useState } from 'react'
import Header from '../components/Header'
import AddButton from './components/AddButton'
import AddModal from './components/AddModal'
import EditModal from './components/EditModal'
import OfficerCard from './components/OfficerCard'
import { PLACEHOLDER_OFFICERS, type Officer } from './components/placeholders'

export default function OfficersPage() {
    const [officers, setOfficers] = useState<Officer[]>(PLACEHOLDER_OFFICERS)
    const [addOpen, setAddOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<Officer | null>(null)

    const handleAdd = (data: Omit<Officer, 'id'>) => {
        const newOfficer: Officer = {
            ...data,
            id: Date.now(),
        }
        setOfficers(prev => [...prev, newOfficer])
    }

    const handleSave = (updated: Officer) => {
        setOfficers(prev => prev.map(o => o.id === updated.id ? updated : o))
    }

    const handleDelete = (id: number) => {
        setOfficers(prev => prev.filter(o => o.id !== id))
    }

    return (
        <div className="space-y-6 mr-4">
            <div className="flex items-center justify-between gap-4 py-2">
                <Header title="Officers" description="Manage your organization's officers here." />
                <AddButton onClick={() => setAddOpen(true)} />
            </div>

            {officers.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8z" />
                    </svg>
                    <p className="text-sm font-medium">No officers yet</p>
                    <p className="text-xs mt-1">Click &quot;Add Officer&quot; to get started.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {officers.map(officer => (
                        <OfficerCard
                            key={officer.id}
                            officer={officer}
                            onEdit={setEditTarget}
                        />
                    ))}
                </div>
            )}

            <AddModal
                open={addOpen}
                onClose={() => setAddOpen(false)}
                onAdd={handleAdd}
            />
            <EditModal
                officer={editTarget}
                onClose={() => setEditTarget(null)}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </div>
    )
}
