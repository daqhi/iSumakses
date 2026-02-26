'use client'
import React from 'react'
import Image from 'next/image'
import { useSidebar } from '@/src/contexts/SidebarContext'

export default function Sidebar() {
    const { isOpen } = useSidebar()
    return (
        <aside
            className={`flex flex-col h-screen border-r border-gray-100 bg-white shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-0 border-r-0'}`}
        >
            {/* Logo header — aligned height with TopBar */}
            <div className="flex items-center justify-center h-15 px-6 border-b border-gray-100 shadow-md min-w-64">
                <Image
                    src="/logo.svg"
                    alt="iSumakses"
                    width={180}
                    height={28}
                    className="object-contain"
                    priority
                />
            </div>

            {/* Nav items will go here */}
            <nav className="flex-1 py-6 px-4 min-w-64">
            </nav>
        </aside>
    )
}
