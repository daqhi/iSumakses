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
		<main className="min-h-screen bg-white flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-20 py-6 sm:py-8 md:py-10">
            <div className="w-full max-w-5xl">
                <nav className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-1 bg-gradient-to-r from-color1 to-color2 w-full sm:w-auto px-2 sm:px-3 py-2 rounded-2xl lg:rounded-full text-white">
                    <Link
                        key="/about/overview"
                        href="/about/overview"
                        className={`flex-1 sm:flex-none text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/about/overview' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Overview
                    </Link>
                    <Link
                        key="/about/mission-vision"
                        href="/about/mission-vision"
                        className={`flex-1 sm:flex-none text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/about/mission-vision' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Mission &amp; Vision
                    </Link>
                    <Link
                        key="/about/officers"
                        href="/about/officers"
                        className={`flex-1 sm:flex-none text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/about/officers' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Officers
                    </Link>
                    <Link
                        key="/about/partners"
                        href="/about/partners"
                        className={`flex-1 sm:flex-none text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/about/partners' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Partners
                    </Link>
                </nav>
            </div>

			{children}
		</main>
	);
}
