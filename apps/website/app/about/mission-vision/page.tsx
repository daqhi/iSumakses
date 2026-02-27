import Link from 'next/link'

export default function Overview() {
    const navItems = [
        { label: 'Overview', href: '/about/overview' },
        { label: 'Mission & Vision', href: '/about/mission-vision' },
        { label: 'History', href: '/about/history' },
        { label: 'Officers', href: '/about/officers' },
        { label: 'Partners', href: '/about/partners' },
    ]

    return (
        <div className="flex flex-col items-center justify-center px-20 py-10">
            <nav className="flex flex-row bg-gradient-to-r from-color1 to-color2 w-fit space-x-15 px-3 py-2 rounded-full text-white">
                {navItems.map((item, index) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`text-lg font-regular rounded-full px-2 ${
                            index === 0
                                ? 'bg-white text-color2 px-3'
                                : 'text-white px-3'
                        }`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>


        </div>
    )
}