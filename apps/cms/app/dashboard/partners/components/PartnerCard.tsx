'use client'

import React from 'react'
import Image from 'next/image'
import type { Partner } from '@/src/lib/types'

type Props = {
    partner: Partner
    onEdit: (partner: Partner) => void
}

export default function PartnerCard({ partner, onEdit }: Props) {
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col items-center text-center gap-3">
            <div className="relative w-24 h-24 rounded-lg overflow-hidden ring-1 ring-gray-100 bg-gray-50 flex items-center justify-center p-2">
                {partner.logo ? (
                    <Image
                        src={partner.logo}
                        alt={partner.name}
                        fill
                        className="object-contain p-2"
                        unoptimized
                    />
                ) : (
                    <span className="text-gray-400 text-xs">No Logo</span>
                )}
            </div>

            <div className="flex-1 w-full mt-1">
                <p className="text-base font-semibold text-gray-900 leading-tight">{partner.name}</p>
                {partner.url && (
                    <a href={partner.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline mt-1 block truncate">
                        {partner.url}
                    </a>
                )}
                <span className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    partner.status === 'published' ? 'bg-green-100 text-green-700' : partner.status === 'draft' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                }`}>
                    {partner.status}
                </span>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2 w-full">{partner.description}</p>
            </div>

            <button
                onClick={() => onEdit(partner)}
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all duration-150 cursor-pointer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Edit
            </button>
        </div>
    )
}
