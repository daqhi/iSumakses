import React from 'react'
import Link from 'next/link'
import AuthProvider from '../../src/contexts/AuthContext'
export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            {children}
        </AuthProvider>
    )
}