'use client'

import React, { useState, useEffect } from 'react'
import { SupabaseClient } from '@supabase/supabase-js'
import type { FAQ, Status } from '@/src/lib/types'

type Props = {
    faq: FAQ
    onClose: () => void
    supabase: SupabaseClient
    onSave: (updated: FAQ) => Promise<void>
    onDelete: (id: string) => Promise<void>
}

export default function EditModal({ faq, onClose, supabase, onSave, onDelete }: Props) {
    const [question, setQuestion] = useState(faq.question)
    const [answer, setAnswer] = useState(faq.answer)
    const [category, setCategory] = useState(faq.category)
    const [sortOrder, setSortOrder] = useState<number>(faq.sort_order)
    const [status, setStatus] = useState<Status>(faq.status)

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        setQuestion(faq.question)
        setAnswer(faq.answer)
        setCategory(faq.category)
        setSortOrder(faq.sort_order)
        setStatus(faq.status)
        setError(null)
    }, [faq])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!question.trim() || !answer.trim()) {
            setError('Question and answer are required.')
            return
        }

        setIsSubmitting(true)
        try {
            await onSave({
                ...faq,
                question: question.trim(),
                answer: answer.trim(),
                category: category.trim() || 'General',
                sort_order: sortOrder,
                status
            })
            onClose()
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred while saving.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDeleteClick = async () => {
        if (!window.confirm('Are you sure you want to delete this FAQ? This action cannot be undone.')) {
            return
        }
        
        setIsDeleting(true)
        setError(null)
        try {
            await onDelete(faq.id)
            onClose()
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred while deleting.')
            setIsDeleting(false)
        }
    }


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col transform transition-all">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Edit FAQ</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="overflow-y-auto p-6">
                    {error && (
                        <div className="mb-6 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}
                    
                    <form id="edit-faq-form" onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Question <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                required
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Answer <span className="text-red-500">*</span></label>
                            <textarea
                                required
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                rows={4}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <input
                                    type="text"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
                                <input
                                    type="number"
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(parseInt(e.target.value))}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Visibility Status</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value as Status)}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-shadow bg-white"
                            >
                                <option value="draft">Draft (Hidden)</option>
                                <option value="published">Published (Visible)</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>
                    </form>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                    <button
                        type="button"
                        onClick={handleDeleteClick}
                        disabled={isDeleting || isSubmitting}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                        {isDeleting ? 'Deleting...' : 'Delete FAQ'}
                    </button>
                    
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting || isDeleting}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            form="edit-faq-form"
                            disabled={isSubmitting || isDeleting}
                            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50 min-w-[100px]"
                        >
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
