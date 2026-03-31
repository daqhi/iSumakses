'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebar } from '@/src/contexts/SidebarContext'
import SidebarItemGroup from './ui/SidebarItemGroup'
import LogoutButton from '../dashboard/LogoutButton'
import {
    LayoutDashboard,
    FileText,
    Calendar,
    Users,
    Image as ImageIcon,
    UserCircle,
    Handshake,
    Mail,
    Settings,
    Home,
    Phone,
} from 'lucide-react'

const ICON_SIZE = 18

export default function Sidebar() {
    const { isOpen } = useSidebar()
    const pathname = usePathname()
    const isDashboardActive = pathname === '/dashboard'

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

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 min-w-64 space-y-3">
                <Link
                    href="/dashboard"
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isDashboardActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                >
                    <LayoutDashboard size={ICON_SIZE} />
                    Dashboard
                </Link>

                <SidebarItemGroup
                    label="Core Pages"
                    items={[
                        { label: 'Homepage', href: '/dashboard/pages/home', icon: <Home size={ICON_SIZE} /> },
                        { label: 'Our Impact', href: '/dashboard/pages/our-impact', icon: <Calendar size={ICON_SIZE} /> },
                        { label: 'Contact Us', href: '/dashboard/pages/contact', icon: <Phone size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="About Pages"
                    items={[
                        { label: 'Overview', href: '/dashboard/pages/about/overview', icon: <FileText size={ICON_SIZE} /> },
                        { label: 'Partners Layout', href: '/dashboard/pages/about/partners', icon: <Handshake size={ICON_SIZE} /> },
                        { label: 'Officers Layout', href: '/dashboard/pages/about/officers', icon: <UserCircle size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="Get Involved Pages"
                    items={[
                        { label: 'Volunteer', href: '/dashboard/pages/get-involved/volunteer', icon: <Users size={ICON_SIZE} /> },
                        { label: 'Partner With Us', href: '/dashboard/pages/get-involved/partner-with-us', icon: <Handshake size={ICON_SIZE} /> },
                        { label: 'Invite Us', href: '/dashboard/pages/get-involved/invite-us', icon: <Calendar size={ICON_SIZE} /> },
                        { label: 'Support Us', href: '/dashboard/pages/get-involved/support-us', icon: <ImageIcon size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="Content Library"
                    items={[
                        { label: 'All Pages', href: '/dashboard/pages', icon: <FileText size={ICON_SIZE} />, exact: true },
                        { label: 'Events Registry', href: '/dashboard/events', icon: <Calendar size={ICON_SIZE} /> },
                        { label: 'Media Assets', href: '/dashboard/media', icon: <ImageIcon size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="Organization"
                    items={[
                        { label: 'Officers', href: '/dashboard/officers', icon: <UserCircle size={ICON_SIZE} /> },
                        { label: 'Partners', href: '/dashboard/partners', icon: <Handshake size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="Site Support"
                    items={[
                        { label: 'Form URLS', href: '/dashboard/forms', icon: <Mail size={ICON_SIZE} /> },
                        { label: 'FAQ Manager', href: '/dashboard/contact', icon: <Mail size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="System"
                    items={[
                        { label: 'Global Settings', href: '/dashboard/settings', icon: <Settings size={ICON_SIZE} /> },
                        { label: 'Users', href: '/dashboard/users', icon: <Users size={ICON_SIZE} /> },
                    ]}
                />
            </nav>

            {/* Sidebar Footer — Persistent Logout */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/30">
                <LogoutButton />
                <div className="mt-3 px-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">iSumakses v2.1.0</p>
                </div>
            </div>
        </aside>
    )
}
