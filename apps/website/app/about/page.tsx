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

            <section className='flex flex-col items-center py-10'>
                <h3 className="font-bold text-[55px] text-color2">About i-SUMAKSES</h3>
                <p className="font-medium text-gray-600">Transforming lives through digital literacy and financial education since 2025</p>
            </section>

            <section className='flex flex-row items-center py-10 space-x-10 px-20 text-lg'>
                <img src='/images/herobannerpic.jpg' alt='About Us Image' className='w-full h-auto rounded-2xl shadow-lg' />
                <div className="flex flex-col space-y-5">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                        ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                        mollit anim id est laborum.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque
                        sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor.
                    </p>
                </div>
            </section>

            <section className='flex flex-row space-x-5 py-5 w-full justify-between px-20'>
                <div className="flex flex-col flex-1 py-7 px-10 border border-gray-300 space-y-5 rounded-2xl">
                    <p className="font-bold text-lg">Our Focus Areas</p>
                    <ul className='list-disc list-inside text-gray-500'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-7 px-10 border border-gray-300 space-y-5 rounded-2xl">
                    <p className="font-bold text-lg">Our Approach</p>
                    <ul className='list-disc list-inside text-gray-500'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-7 px-10 border border-gray-300 space-y-5 rounded-2xl">
                    <p className="font-bold text-lg">Our Impact</p>
                    <ul className='list-disc list-inside text-gray-500'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
            </section>
        </div>
    )
}