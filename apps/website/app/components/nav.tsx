import Link from 'next/link'

const navItems = {
    '/': {
        name: 'Home',
    },
    '/about': {
        name: 'About',
    },
    '/programs': {
        name: 'Programs',
    },
    '/contact': {
        name: 'Contact',
    },
    '/get-involved': {
        name: 'Get Involved',
    }

    // 'https://vercel.com/templates/next.js/portfolio-starter-kit': {
    //     name: 'deploy',
    // },
}

export function Navbar() {
    return (
        <aside className="sticky top-0 z-50 tracking-tight px-20 py-2 shadow-md bg-white backdrop-blur">
            <div>
                <nav
                    className="flex flex-row justify-between relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
                    id="nav"
                >
                    <img src="/branding/LOGO-word.png" alt="iSumakses Logo" className="h-8 w-auto" />

                    <div className="flex flex-row space-x-4 text-[#424242] items-center">
                        {Object.entries(navItems).map(([path, { name }]) => {
                            const isGetInvolved = path === '/get-involved'
                            const isHome = path === '/'

                            return (
                                <Link
                                    key={path}
                                    href={path}
                                    className={`rounded-md transition-all hover:bg-blue-100 flex align-middle relative py-1 px-4 ${
                                        isGetInvolved ? 'bg-blue-600 text-white rounded-md hover:bg-blue-600'
                                        : isHome ? 'bg-blue-200 text-black rounded-md hover:bg-blue-200' 
                                        : ''
                                    }`}
                                >
                                    {name}
                                </Link>
                            )
                        })}
                    </div>
                </nav>
            </div>
        </aside>
    )
}