"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = {
    '/': {
        name: 'Home',
    },
    '/about/overview': {
        name: 'About',
    },
    '/programs/upcoming': {
        name: 'Programs',
    },
    '/contact': {
        name: 'Contact',
    },
    '/get-involved/join-us': {
        name: 'Get Involved',
    }
}

export function Navbar() {
    const pathname = usePathname();

    return (
        <aside className="sticky top-0 z-50 tracking-tight px-20 py-2 bg-white/50 backdrop-blur-md relative
after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px]
after:bg-white/40 after:blur-sm">
            <nav
                className="flex flex-row justify-between relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
                id="nav"
            >
                <img src="/branding/LOGO-word.png" alt="iSumakses Logo" className="h-8 w-auto" />

                <div className="flex flex-row space-x-4 text-[#424242] items-center">
                    {Object.entries(navItems).map(([path, { name }]) => {
                        const isGetInvolvedBtn = path === '/get-involved/join-us';
                        
                        let isActive = false;
                        if (path === '/') {
                            isActive = pathname === '/';
                        } else {
                            // Extract base route (e.g., "/about" from "/about/overview")
                            const baseRoute = path.split('/').slice(0, 2).join('/');
                            isActive = pathname.startsWith(baseRoute);
                        }

                        return (
                            <Link
                                key={path}
                                href={path}
                                className={`rounded-md transition-all hover:underline flex align-middle relative py-1 px-4 duration-300 transition ease-in-out ${
                                    isGetInvolvedBtn
                                        ? isActive 
                                            ? 'bg-blue-700 text-white hover:bg-blue-600' 
                                            : 'bg-blue-600 text-white hover:bg-blue-600'
                                        : isActive 
                                            ? 'underline text-gray-800 font-bold' 
                                            : ''
                                }`}
                            >
                                {name}
                            </Link>
                        )
                    })}
                </div>
            </nav>
        </aside>
    )
}