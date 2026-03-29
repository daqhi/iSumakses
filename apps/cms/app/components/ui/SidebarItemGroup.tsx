'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'

export type SidebarItem = {
    label: string
    href: string
    icon?: ReactNode
    exact?: boolean
}

type SidebarItemGroupProps = {
    label?: string
    items: SidebarItem[]
    defaultOpen?: boolean
}

export default function SidebarItemGroup({ label, items, defaultOpen = true }: SidebarItemGroupProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen)
    const pathname = usePathname()
    const hasActiveChild = items.some((item) => {
        if (item.exact) return pathname === item.href
        return pathname === item.href || pathname.startsWith(item.href + '/')
    })

    return (
        <div>
            {label && (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-gray-50 transition-colors group cursor-pointer"
                >
                    <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                        hasActiveChild ? 'text-gray-600' : 'text-gray-400 group-hover:text-gray-600'
                    }`}>
                        {label}
                    </span>
                    <ChevronDown
                        className={`w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 transition-all duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                </button>
            )}
            <div className={`flex flex-col gap-0.5 overflow-hidden transition-all duration-200 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-0.5' : 'max-h-0 opacity-0'}`}>
                {items.map((item) => {
                    const isActive = item.exact 
                        ? pathname === item.href 
                        : (pathname === item.href || pathname.startsWith(item.href + '/'))
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                                isActive
                                    ? 'bg-blue-50 text-blue-700 font-medium'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                        >
                            {item.icon && <span className="shrink-0">{item.icon}</span>}
                            {item.label}
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}
