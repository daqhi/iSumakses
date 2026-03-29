"use client";

import { usePathname } from 'next/navigation'

export default function MilestonesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <main className="min-h-screen flex flex-col">
            {children}
        </main>
    );
}