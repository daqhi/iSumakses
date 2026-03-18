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
            <div className="w-full max-w-5xl">
                <nav className="flex flex-row bg-gradient-to-r from-color1 to-color2 w-1/2 space-x-2 px-3 py-2 rounded-full text-white">
                    <Link
                        key="/programs/upcoming"
                        href="/programs/upcoming"
                        className={`w-1/2 text-center text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/programs/upcoming' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Upcoming Programs
                    </Link>
                    <Link
                        key="/programs/past"
                        href="/programs/past"
                        className={`w-1/2 text-center text-lg font-regular rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                            pathname === '/programs/past' ? 'bg-white text-color2' : 'text-white'
                        }`}
                    >
                        Past Programs
                    </Link>
                </nav>
            </div>

			{children}
		</main>
	);
}
