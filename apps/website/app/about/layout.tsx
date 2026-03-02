"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function AboutLayout({
	children,
}: {
	children: React.ReactNode;

}) {
    const pathname = usePathname();

	return (
		//TO FIX: add hover animation to the nav links, and make the active link more visually distinct
		<main className="min-h-screen bg-white flex flex-col items-center px-20 py-10">
            <nav className="flex flex-row bg-gradient-to-r from-color1 to-color2 w-fit space-x-15 px-3 py-2 rounded-full text-white">
                <Link
                    key="/about/overview"
                    href="/about/overview"
                    className={`text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/about/overview' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Overview
                </Link>
                <Link
                    key="/about/mission-vision"
                    href="/about/mission-vision"
                    className={`text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/about/mission-vision' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Mission &amp; Vision
                </Link>
                <Link
                    key="/about/history"
                    href="/about/history"
                    className={`text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/about/history' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    History
                </Link>
                <Link
                    key="/about/officers"
                    href="/about/officers"
                    className={`text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/about/officers' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Officers
                </Link>
                <Link
                    key="/about/partners"
                    href="/about/partners"
                    className={`text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/about/partners' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Partners
                </Link>
            </nav>

			{children}
		</main>
	);
}
