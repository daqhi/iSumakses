import Link from 'next/link'

export default function AboutLayout({
	children,
}: {
	children: React.ReactNode;

}) {
	return (
		<main className="min-h-screen bg-white flex flex-col items-center px-20 py-10">
            <nav className="flex flex-row bg-gradient-to-r from-color1 to-color2 w-fit space-x-15 px-3 py-2 rounded-full text-white">
                <Link
                    key="/about"
                    href="/about"
                    className="text-lg font-regular rounded-full px-2 bg-white text-color2 px-3"
                >
                    Overview
                </Link>
                <Link
                    key="/about/mission-vision"
                    href="/about/mission-vision"
                    className="text-lg font-regular rounded-full px-2 text-white px-3"
                >
                    Mission &amp; Vision
                </Link>
                <Link
                    key="/about/history"
                    href="/about/history"
                    className="text-lg font-regular rounded-full px-2 text-white px-3"
                >
                    History
                </Link>
                <Link
                    key="/about/officers"
                    href="/about/officers"
                    className="text-lg font-regular rounded-full px-2 text-white px-3"
                >
                    Officers
                </Link>
                <Link
                    key="/about/partners"
                    href="/about/partners"
                    className="text-lg font-regular rounded-full px-2 text-white px-3"
                >
                    Partners
                </Link>
            </nav>

			{children}
		</main>
	);
}
