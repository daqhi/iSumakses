"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserPlus, Handshake, Globe, Mic2, Lightbulb } from 'lucide-react';

export default function GetInvolvedLayout({
    children,
}: {
    children: React.ReactNode;

}) {
    const pathname = usePathname();

    return (
        //TO FIX: add hover animation to the nav links, and make the active link more visually distinct
        <main className="min-h-screen bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center">
                {/* <MiniGetInvolvedLayout /> */}
                <div className="w-full max-w-5xl sm:py-2">
                    <nav className="grid w-full grid-cols-1 gap-2 rounded-2xl bg-gradient-to-r from-color1 to-color2 p-2 text-white sm:grid-cols-2 sm:rounded-2xl md:flex md:flex-row md:gap-1 md:px-3 md:py-2 lg:rounded-full">
                        <Link
                            key="/get-involved/volunteer"
                            href="/get-involved/volunteer"
                            className={`flex-1 basis-0 rounded-full px-3 py-2 text-center text-sm transition-all hover:bg-white/80 hover:text-color2 sm:text-base md:px-4 md:py-1 md:text-base lg:px-5 lg:text-lg ${pathname === '/get-involved/volunteer' ? 'bg-white font-semibold text-color2 shadow-sm' : 'text-white'
                                }`}
                        >
                            Volunteer
                        </Link>
                        <Link
                            key="/get-involved/partner-with-us"
                            href="/get-involved/partner-with-us"
                            className={`flex-1 basis-0 rounded-full px-3 py-2 text-center text-sm transition-all hover:bg-white/80 hover:text-color2 sm:text-base md:px-4 md:py-1 md:text-base lg:px-5 lg:text-lg ${pathname === '/get-involved/partner-with-us' ? 'bg-white font-semibold text-color2 shadow-sm' : 'text-white'
                                }`}
                        >
                            Collaborate with Us
                        </Link>
                        <Link
                            key="/get-involved/invite-us"
                            href="/get-involved/invite-us"
                            className={`flex-1 basis-0 rounded-full px-3 py-2 text-center text-sm transition-all hover:bg-white/80 hover:text-color2 sm:text-base md:px-4 md:py-1 md:text-base lg:px-5 lg:text-lg ${pathname === '/get-involved/invite-us' ? 'bg-white font-semibold text-color2 shadow-sm' : 'text-white'
                                }`}
                        >
                            Invite Us
                        </Link>
                        <Link
                            key="/get-involved/support-us"
                            href="/get-involved/support-us"
                            className={`flex-1 basis-0 rounded-full px-3 py-2 text-center text-sm transition-all hover:bg-white/80 hover:text-color2 sm:text-base md:px-4 md:py-1 md:text-base lg:px-5 lg:text-lg ${pathname === '/get-involved/support-us' ? 'bg-white font-semibold text-color2 shadow-sm' : 'text-white'
                                }`}
                        >
                            Support Us
                        </Link>
                    </nav>
                </div>

                {children}
            </div>
        </main>
    );
}


function MiniGetInvolvedLayout() {
    return (
        <div className="w-full">
            <h1 className="text-center text-4xl font-bold text-color2 sm:text-5xl lg:text-6xl">Get Involved</h1>
            <section className="grid w-full grid-cols-1 gap-4 py-6 sm:grid-cols-2 sm:gap-5 sm:py-8 lg:grid-cols-4 lg:gap-6 lg:py-10">
                <div className="group flex h-full flex-col items-center rounded-2xl border border-gray-200 p-5 sm:p-6 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10 hover:-translate-y-1">
                    <div className="rounded-full bg-red-500/10 p-3 sm:p-4 lg:p-5 transition-transform duration-500 group-hover:scale-110">
                        <Handshake className="h-7 w-7 text-red-500 sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
                    </div>
                    <h1 className="pt-4 text-center text-base font-bold leading-tight sm:pt-5 sm:text-lg group-hover:text-red-600 transition-colors">Join us as a Volunteer</h1>
                    <p className="pt-2 text-center text-xs leading-relaxed text-maingray sm:text-sm">Be part of the Sakses Collective and help deliver learning sessions, campaigns, and community initiatives.</p>
                </div>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-gray-200 p-5 sm:p-6 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-color1/10 hover:-translate-y-1">
                    <div className="rounded-full bg-color1/10 p-3 sm:p-4 lg:p-5 transition-transform duration-500 group-hover:scale-110">
                        <Globe className="h-7 w-7 text-color1 sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
                    </div>
                    <h1 className="pt-4 text-center text-base font-bold leading-tight sm:pt-5 sm:text-lg group-hover:text-color1 transition-colors">Collaborate with Us</h1>
                    <p className="pt-2 text-center text-xs leading-relaxed text-maingray sm:text-sm">Work with i-SUMAKSES on projects, events, and programs that promote digital and financial literacy.</p>
                </div>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-gray-200 p-5 sm:p-6 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-yellow-500/10 hover:-translate-y-1">
                    <div className="rounded-full bg-yellow-500/10 p-3 sm:p-4 lg:p-5 transition-transform duration-500 group-hover:scale-110">
                        <Mic2 className="h-7 w-7 text-yellow-500 sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
                    </div>
                    <h1 className="pt-4 text-center text-base font-bold leading-tight sm:pt-5 sm:text-lg group-hover:text-yellow-600 transition-colors">Invite us as a Speaker</h1>
                    <p className="pt-2 text-center text-xs leading-relaxed text-maingray sm:text-sm">Bring i-SUMAKSES to your school or organization through talks, workshops, and learning sessions.</p>
                </div>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-gray-200 p-5 sm:p-6 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-color2/10 hover:-translate-y-1">
                    <div className="rounded-full bg-color2/10 p-3 sm:p-4 lg:p-5 transition-transform duration-500 group-hover:scale-110">
                        <Lightbulb className="h-7 w-7 text-color2 sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
                    </div>
                    <h1 className="pt-4 text-center text-base font-bold leading-tight sm:pt-5 sm:text-lg group-hover:text-color2 transition-colors">Support our Initiatives</h1>
                    <p className="pt-2 text-center text-xs leading-relaxed text-maingray sm:text-sm">Partner with us through sponsorships, resources, or opportunities that help expand our impact.</p>
                </div>
            </section>
        </div>

    )
}