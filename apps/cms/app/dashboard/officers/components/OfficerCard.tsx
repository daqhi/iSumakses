'use client'

import React from 'react'
import Image from 'next/image'
import type { Officer } from '@/src/lib/types'

type Props = {
    officer: Officer
    onEdit: (officer: Officer) => void
}

export default function OfficerCard({ officer, onEdit }: Props) {
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col items-center text-center gap-3">
            <div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-gray-100">
                <Image
                    src={officer.photo}
                    alt={officer.name}
                    fill
                    className="object-cover"
                    unoptimized
                />
            </div>

            <div className="flex-1 w-full">
                <p className="text-base font-semibold text-gray-900 leading-tight">{officer.name}</p>
                <p className="text-sm text-blue-600 font-medium mt-0.5">{officer.position}</p>
                
                <div className="flex flex-wrap justify-center gap-1.5 mt-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                        officer.status === 'published' ? 'bg-green-100 text-green-700' : officer.status === 'draft' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                        {officer.status}
                    </span>
                    {officer.department && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-100">
                            {officer.department.name}
                        </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-purple-50 text-purple-600 border border-purple-100">
                        Rank {officer.hierarchy_tier}
                    </span>
                </div>
            </div>

            <button
                onClick={() => onEdit(officer)}
                className="w-full mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all duration-150 cursor-pointer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Edit
            </button>
        </div>
    )
}
