import React from 'react'
import AuthProvider from '../../src/contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import SidebarProvider from '@/src/contexts/SidebarContext'
export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <SidebarProvider>
                <div className="flex h-screen overflow-hidden">
                    <Sidebar />
                    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                        <TopBar />
                        <main className="flex-1 p-6 overflow-y-auto">
                            {children}
                        </main>
                    </div>
                </div>
            </SidebarProvider>
        </AuthProvider>
    )
}