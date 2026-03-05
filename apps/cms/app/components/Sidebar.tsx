'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebar } from '@/src/contexts/SidebarContext'
import SidebarItemGroup from './ui/SidebarItemGroup'
import {
    LayoutDashboard,
    FileText,
    PenSquare,
    Calendar,
    Image as ImageIcon,
    UserCircle,
    Handshake,
    Menu,
    PanelBottom,
    Mail,
    Users,
    Settings,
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
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isDashboardActive
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                >
                    <LayoutDashboard size={ICON_SIZE} />
                    Dashboard
                </Link>

                <SidebarItemGroup
                    label="Content"
                    items={[
                        { label: 'Pages', href: '/dashboard/pages', icon: <FileText size={ICON_SIZE} /> },
                        { label: 'Blog', href: '/dashboard/blog', icon: <PenSquare size={ICON_SIZE} /> },
                        { label: 'Events', href: '/dashboard/events', icon: <Calendar size={ICON_SIZE} /> },
                        { label: 'Media', href: '/dashboard/media', icon: <ImageIcon size={ICON_SIZE} /> },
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
                    label="Site"
                    items={[
                        { label: 'Navigation', href: '/dashboard/navigation', icon: <Menu size={ICON_SIZE} /> },
                        { label: 'Footer', href: '/dashboard/footer', icon: <PanelBottom size={ICON_SIZE} /> },
                        { label: 'Contact & FAQ', href: '/dashboard/contact', icon: <Mail size={ICON_SIZE} /> },
                    ]}
                />

                <SidebarItemGroup
                    label="System"
                    items={[
                        { label: 'Users', href: '/dashboard/users', icon: <Users size={ICON_SIZE} /> },
                        { label: 'Settings', href: '/dashboard/settings', icon: <Settings size={ICON_SIZE} /> },
                    ]}
                />
            </nav>
        </aside>
    )
}
