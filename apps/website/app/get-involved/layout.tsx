"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserPlus, Handshake, Heart, MailCheck } from 'lucide-react';

export default function GetInvolvedLayout({
    children,
}: {
    children: React.ReactNode;

}) {
    const pathname = usePathname();

    const getInvolved = [
        {
            logo: "UserPlus",
            color: "blue",
            title: "Become a member",
            description: "hellloo"
        }, 
        {
            logo: ""
        }
    ]

    return (
        //TO FIX: add hover animation to the nav links, and make the active link more visually distinct
        <main className="min-h-screen bg-white flex flex-col items-center px-20 py-10">

            <h1 className="font-bold text-6xl text-color2">Get Involved</h1>
            <section className="w-full py-10 px-20 flex flex-row items-stretch justify-between space-x-5">
                <div className="flex flex-col items-center w-1/4 border border-gray-300 rounded-xl p-6">
                    <div className="bg-color2/10 p-5 rounded-full">
                        <UserPlus className="w-10 h-10 text-color2" />
                    </div>
                    <h1 className="text-lg font-semibold pt-2 leading-none text-center pt-6">Join Us</h1>
                    <p className="pt-2 text-sm text-maingray text-center leading-tight">Join our community and participate in programs designed to develop your skills</p>
                </div>
                <div className="flex flex-col items-center w-1/4 border border-gray-300 rounded-xl p-4">
                    <div className="bg-color2/10 p-5 rounded-full ">
                        <UserPlus className="w-12 h-12 text-color2" />
                    </div>
                    <h1 className="text-lg font-semibold pt-2 leading-none text-center pt-6">Become a member</h1>
                    <p className="pt-2 text-sm text-maingray text-center leading-tight">Join our community and participate in programs designed to develop your skills</p>
                </div>
            </section>

            <nav className="flex flex-row flex-nowrap overflow-x-auto bg-gradient-to-r from-color1 to-color2 w-auto space-x-2 px-3 py-2 rounded-full text-white no-scrollbar">
                <Link
                    key="/get-involved/join-us"
                    href="/get-involved/join-us"
                    className={`w-48 flex-shrink-0 text-center text-lg font-regular whitespace-nowrap rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/get-involved/join-us' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Join Us
                </Link>
                <Link
                    key="/get-involved/volunteer"
                    href="/get-involved/volunteer"
                    className={`w-48 flex-shrink-0 text-center text-lg font-regular whitespace-nowrap rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/get-involved/volunteer' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                   Volunteer
                </Link>
                <Link
                    key="/get-involved/partner-with-us"
                    href="/get-involved/partner-with-us"
                    className={`w-48 flex-shrink-0 text-center text-lg font-regular whitespace-nowrap rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/get-involved/partner-with-us' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Partner with Us
                </Link>
                <Link
                    key="/get-involved/book-us"
                    href="/get-involved/book-us"
                    className={`w-48 flex-shrink-0 text-center text-lg font-regular whitespace-nowrap rounded-full px-5 py-1 transition-colors hover:bg-white/80 hover:text-color2 ${
                        pathname === '/get-involved/book-us' ? 'bg-white text-color2' : 'text-white'
                    }`}
                >
                    Book Us
                </Link>
            </nav>

            {children}
        </main>
    );
}
