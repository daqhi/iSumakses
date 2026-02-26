import React from 'react'
import Link from 'next/link'
import AuthProvider from '../../src/contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import SidebarProvider from '@/src/contexts/SidebarContext'
export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <SidebarProvider>
                <div className="flex min-h-screen bg-gray-50">
                    <Sidebar />
                    <div className="flex-1 flex flex-col min-w-0">
                        <TopBar />
                        <main className="flex-1 p-6">
                            {children}
                        </main>
                    </div>
                </div>
            </SidebarProvider>
        </AuthProvider>
    )
}