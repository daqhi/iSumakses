'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import { SupabaseClient } from '@supabase/supabase-js'
import { Department } from '@repo/supabase/types'
import { 
    listDepartments, 
    createDepartment, 
    updateDepartment, 
    deleteDepartment 
} from '@/src/lib/db/departments'

interface DepartmentsManagementProps {
    supabase: SupabaseClient
    onUpdate?: () => void
}

export default function DepartmentsManagement({ supabase, onUpdate }: DepartmentsManagementProps) {
    const [departments, setDepartments] = useState<Department[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isAdding, setIsAdding] = useState(false)
    const [editingId, setEditingId] = useState<string | null>(null)
    
    const [newName, setNewName] = useState('')
    const [newSortOrder, setNewSortOrder] = useState(0)
    
    const [editName, setEditName] = useState('')
    const [editSortOrder, setEditSortOrder] = useState(0)

    useEffect(() => {
        let isMounted = true
        
        const load = async () => {
            setIsLoading(true)
            const { data, error: fetchError } = await listDepartments(supabase)
            if (!isMounted) return
            
            if (fetchError) {
                setError(fetchError.message)
            } else {
                setDepartments(data || [])
            }
            setIsLoading(false)
        }
        
        load()
        return () => { isMounted = false }
    }, [supabase])

    const handleAdd = async () => {
        if (!newName.trim()) return
        const { data, error: addError } = await createDepartment(supabase, {
            name: newName,
            sort_order: newSortOrder
        })
        if (addError) {
            setError(addError.message)
        } else {
            setDepartments(prev => [...prev, data!].sort((a, b) => a.sort_order - b.sort_order))
            setNewName('')
            setNewSortOrder(departments.length + 1)
            setIsAdding(false)
            onUpdate?.()
        }
    }

    const handleUpdate = async (id: string) => {
        if (!editName.trim()) return
        const { data, error: updateError } = await updateDepartment(supabase, id, {
            name: editName,
            sort_order: editSortOrder
        })
        if (updateError) {
            setError(updateError.message)
        } else {
            setDepartments(prev => 
                prev.map(d => d.id === id ? data! : d).sort((a, b) => a.sort_order - b.sort_order)
            )
            setEditingId(null)
            onUpdate?.()
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this department? Officers in this department will no longer have a department associated.')) return
        const { error: deleteError } = await deleteDepartment(supabase, id)
        if (deleteError) {
            setError(deleteError.message)
        } else {
            setDepartments(prev => prev.filter(d => d.id !== id))
            onUpdate?.()
        }
    }

    const startEdit = (dept: Department) => {
        setEditingId(dept.id)
        setEditName(dept.name)
        setEditSortOrder(dept.sort_order)
    }

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-semibold text-gray-900">Manage Departments</h3>
                {!isAdding && (
                    <button 
                        onClick={() => {
                            setIsAdding(true)
                            setNewSortOrder(departments.length > 0 ? Math.max(...departments.map(d => d.sort_order)) + 1 : 1)
                        }}
                        className="text-sm flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add Department
                    </button>
                )}
            </div>

            <div className="p-6">
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-center justify-between">
                        {error}
                        <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
                    </div>
                )}

                <div className="space-y-3">
                    {isAdding && (
                        <div className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-100 animate-in fade-in slide-in-from-top-1">
                            <input 
                                type="text" 
                                placeholder="Department Name"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                autoFocus
                            />
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500 font-medium">Order:</span>
                                <input 
                                    type="number" 
                                    value={newSortOrder}
                                    onChange={(e) => setNewSortOrder(parseInt(e.target.value))}
                                    className="w-16 px-2 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                />
                            </div>
                            <div className="flex items-center gap-1">
                                <button onClick={handleAdd} className="p-1.5 text-green-600 hover:bg-green-100 rounded-md transition-colors">
                                    <Check className="w-4 h-4" />
                                </button>
                                <button onClick={() => setIsAdding(false)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-md transition-colors">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    )}

                    {isLoading ? (
                        <div className="text-sm text-gray-500 text-center py-4">Loading departments...</div>
                    ) : departments.length === 0 && !isAdding ? (
                        <div className="text-sm text-gray-500 text-center py-4 italic">No departments created yet.</div>
                    ) : (
                        departments.map((dept) => (
                            <div key={dept.id} className="group flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:border-gray-200 hover:bg-gray-50 transition-all">
                                {editingId === dept.id ? (
                                    <div className="flex items-center gap-3 w-full animate-in fade-in">
                                        <input 
                                            type="text" 
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        />
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-gray-500 font-medium">Order:</span>
                                            <input 
                                                type="number" 
                                                value={editSortOrder}
                                                onChange={(e) => setEditSortOrder(parseInt(e.target.value))}
                                                className="w-16 px-2 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                            />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => handleUpdate(dept.id)} className="p-1.5 text-green-600 hover:bg-green-100 rounded-md transition-colors">
                                                <Check className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => setEditingId(null)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-md transition-colors">
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold border border-blue-100">
                                                {dept.sort_order}
                                            </div>
                                            <span className="font-medium text-gray-700">{dept.name}</span>
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => startEdit(dept)}
                                                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                                title="Edit"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(dept.id)}
                                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
