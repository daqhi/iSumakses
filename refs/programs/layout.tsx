"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function ProgramsLayout({
	children,
}: {
	children: React.ReactNode;

}) {
    const pathname = usePathname();

	return (
		//TO FIX: add hover animation to the nav links, and make the active link more visually distinct
		<main className="min-h-screen bg-white flex flex-col items-center px-20 py-10">
            <div className="w-full max-w-5xl pb-10">
                <nav className="flex flex-col sm:flex-row gap-2 sm:gap-2 bg-gradient-to-r from-color1 to-color2 w-full px-2 sm:px-3 py-2 rounded-2xl lg:rounded-full text-white">
                    <Link
                        key="/programs/upcoming"
                        href="/programs/upcoming"
                        className={`flex-1 basis-0 text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/programs/upcoming' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Upcoming Programs
                    </Link>
                    <Link
                        key="/programs/past"
                        href="/programs/past"
                        className={`flex-1 basis-0 text-center text-xs sm:text-sm md:text-base lg:text-lg font-regular rounded-full px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/programs/past' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Previous Programs
                    </Link>
                </nav>
            </div>

			{children}
		</main>
	);
}
