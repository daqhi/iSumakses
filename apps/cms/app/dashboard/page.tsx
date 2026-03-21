import React from 'react'
import { createClient } from '@repo/supabase/server'
import { redirect } from 'next/navigation'
import LogoutButton from './components/LogoutButton'

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
        redirect("/login");
    }

    return (
        <div>Hello, {user.email}, <LogoutButton /></div>
    )
}