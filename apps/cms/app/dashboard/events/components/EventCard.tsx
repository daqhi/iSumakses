import React from 'react'
import Image from 'next/image'
import type { Program } from '@/src/lib/types'

type Props = {
    program: Program
    onEdit: (program: Program) => void
    onDelete?: (program: Program) => void
}

export default function EventCard({ program, onEdit, onDelete }: Props) {
    return (
        <div className="group relative flex flex-col bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
            {/* Image Section */}
            <div className="relative aspect-video w-full bg-gray-50 border-b border-gray-100 overflow-hidden">
                {program.image ? (
                    <Image
                        src={program.image}
                        alt={program.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        unoptimized
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
                {/* Status Badge */}
                <div className="absolute top-2 right-2 flex gap-1 border border-white/20 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase shadow-sm bg-white/90 backdrop-blur-md text-gray-700">
                    <span className="flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                            program.status === 'published' ? 'bg-green-500' :
                            program.status === 'draft' ? 'bg-amber-500' :
                            'bg-gray-500'
                        }`} />
                        {program.status}
                    </span>
                    {program.status_override && (
                        <>
                            <span className="text-gray-300 mx-0.5">•</span>
                            <span className="text-blue-600">{program.status_override}</span>
                        </>
                    )}
                </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-col flex-1 p-4">
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{program.title}</h3>
                <div className="flex flex-col gap-1 mt-1.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5 line-clamp-1" title={program.location}>
                        <svg className="w-3.5 h-3.5 opacity-70 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="truncate">{program.location || 'No location'}</span>
                    </span>
                    <span className="flex items-center gap-1.5 line-clamp-1" title={`${new Date(program.start_date).toLocaleDateString()}${program.end_date ? ` - ${new Date(program.end_date).toLocaleDateString()}` : ''}`}>
                        <svg className="w-3.5 h-3.5 opacity-70 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="truncate">{new Date(program.start_date).toLocaleDateString()}</span>
                    </span>
                    <span className="flex items-center gap-1.5 line-clamp-1" title={program.participant_num !== null ? `${program.participant_num} participants` : 'Participant number not specified'}>
                        <svg className="w-3.5 h-3.5 opacity-70 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="truncate">{program.participant_num !== null ? program.participant_num : 'No participant number'}</span>
                    </span>
                </div>
            </div>

            {/* Actions overlay - appears on hover */}
            <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-200 flex flex-col items-center justify-center gap-2">
                <button
                    onClick={() => onEdit(program)}
                    className="flex w-32 items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    Edit Event
                </button>
                {onDelete && (
                    <button
                        onClick={() => {
                            if (window.confirm("Are you sure you want to delete this event?")) {
                                onDelete(program);
                            }
                        }}
                        className="flex w-32 items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Delete Event
                    </button>
                )}
            </div>
        </div>
    )
}
