'use client'
import React from 'react'
import { useSidebar } from '@/src/contexts/SidebarContext'

export default function TopBar() {
    const { toggleSidebar } = useSidebar()
    return (
        <header className="flex items-center h-15 w-full gap-4 px-6 border-b border-gray-100 bg-white shadow-md">
            <button onClick={toggleSidebar} className="text-blue-400 hover:text-blue-500 transition-colors cursor-pointer hover:scale-110 active:scale-90 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#006FE0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button>
            <h1 className="text-xl tracking-tight">
                <span className="text-[#006FE0] font-bold">Admin</span>{' '}
                <span className="text-[#006FE0] font-normal">Dashboard</span>
            </h1>
        </header>
    )
}
