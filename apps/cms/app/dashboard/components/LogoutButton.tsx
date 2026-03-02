"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../../src/lib/supabase/client'

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push('/login');
    }

    return (
        <button onClick={handleLogout}>logout</button>
    )
}
