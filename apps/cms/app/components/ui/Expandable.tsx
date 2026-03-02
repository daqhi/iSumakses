'use client'

import { useState, useRef, type ReactNode } from 'react'

type ExpandableProps = {
    title: string
    children: ReactNode
}

export default function Expandable({ title, children }: ExpandableProps) {
    const [isOpen, setIsOpen] = useState(false)
    const contentRef = useRef<HTMLDivElement>(null)

    return (
        <div className="">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-4 py-2 text-left text-sm font-medium text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
            >
                {title}
            </button>

            <div
                ref={contentRef}
                className={`overflow-hidden transition-max-height duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}
            >
                <div className="ml-4 pl-4 border-l border-gray-200 py-2">
                    {children}
                </div>
            </div>
        </div>
    )
}