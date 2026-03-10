"use client";

import { useState } from 'react'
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
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const getLinkClassName = (path: string, isActive: boolean, mobile = false) => {
        const isGetInvolvedBtn = path === '/get-involved/join-us';

        return `rounded-md transition-all hover:underline flex align-middle relative py-1 ${
            mobile ? 'px-3 text-sm' : 'px-4'
        } duration-300 transition ease-in-out ${
            isGetInvolvedBtn
                ? isActive
                    ? 'bg-blue-700 text-white hover:bg-blue-600'
                    : 'bg-blue-600 text-white hover:bg-blue-600'
                : isActive
                    ? 'underline text-[#424242] font-bold'
                    : ''
        }`;
    };

    return (
        <aside className="sticky top-0 z-50 tracking-tight bg-white px-4 py-2 shadow-md sm:px-8 lg:px-20 relative">
            <nav
                className="fade relative flex flex-row items-center justify-between px-0 pb-0 md:relative md:overflow-auto scroll-pr-6"
                id="nav"
            >
                <img src="/branding/LOGO-word.png" alt="iSumakses Logo" className="h-8 w-auto" />

                <button
                    type="button"
                    className="md:hidden rounded-md border border-gray-300 px-3 py-1.5 text-sm font-semibold text-[#424242]"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-nav-menu"
                >
                    Menu
                </button>

                <div className="hidden flex-row items-center space-x-4 text-[#424242] md:flex">
                    {Object.entries(navItems).map(([path, { name }]) => {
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
                                className={getLinkClassName(path, isActive)}
                            >
                                {name}
                            </Link>
                        )
                    })}
                </div>
            </nav>

            {isMenuOpen && (
                <div
                    id="mobile-nav-menu"
                    className="absolute right-4 top-full mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg md:hidden"
                >
                    <div className="flex flex-col gap-1 text-[#424242]">
                        {Object.entries(navItems).map(([path, { name }]) => {
                            let isActive = false;
                            if (path === '/') {
                                isActive = pathname === '/';
                            } else {
                                const baseRoute = path.split('/').slice(0, 2).join('/');
                                isActive = pathname.startsWith(baseRoute);
                            }

                            return (
                                <Link
                                    key={path}
                                    href={path}
                                    className={getLinkClassName(path, isActive, true)}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {name}
                                </Link>
                            )
                        })}
                    </div>
                </div>
            )}
        </aside>
    )
}