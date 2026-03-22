import React from 'react'
import type { FAQ } from '@/src/lib/types'

type Props = {
    faq: FAQ
    onEdit: (faq: FAQ) => void
}

export default function FAQCard({ faq, onEdit }: Props) {
    return (
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col w-full sm:w-[85%]">
                <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-sm font-semibold text-gray-900">{faq.question}</h3>
                    <div className="flex gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                            faq.status === 'published' ? 'bg-green-100 text-green-700' :
                            faq.status === 'draft' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-700'
                        }`}>
                            {faq.status}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-blue-50 text-blue-600">
                            {faq.category || 'General'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-gray-50 border border-gray-200 text-gray-500">
                            Order: {faq.sort_order}
                        </span>
                    </div>
                </div>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">{faq.answer}</p>
            </div>
            
            <div className="mt-4 sm:mt-0 flex shrink-0">
                <button
                    onClick={() => onEdit(faq)}
                    className="flex flex-col items-center justify-center p-3 sm:ml-4 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors group cursor-pointer"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1 opacity-70 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span className="text-xs font-medium">Edit</span>
                </button>
            </div>
        </div>
    )
}
