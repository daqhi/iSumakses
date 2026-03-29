

"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../src/lib/supabase/client'
import { LogOut, User as UserIcon } from 'lucide-react'
import { useAuth } from '../../src/contexts/AuthContext'

export default function LogoutButton() {
    const router = useRouter();
    const { user } = useAuth();
    const userEmail = user?.email || 'Administrator';
    const initial = userEmail.charAt(0).toUpperCase();

    const handleLogout = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.replace('/login');
    }

    return (
        <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-100 rounded-2xl group transition-all duration-300">
            {/* User Info */}
            <div className="flex-1 min-w-0 px-2 flex flex-col justify-center h-10">
                <p className="text-[10px] font-black text-color2 uppercase tracking-widest leading-none mb-1">Active Admin</p>
                <p className="text-xs font-bold text-slate-700 truncate max-w-full">
                    {userEmail}
                </p>
            </div>

            {/* Logout Action */}
            <button
                onClick={handleLogout}
                className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer group/btn"
                title="Sign Out"
            >
                <LogOut size={18} className="group-hover/btn:-translate-x-0.5 transition-transform" />
            </button>
        </div>
    )
}
