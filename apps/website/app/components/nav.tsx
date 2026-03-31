"use client";

import { useEffect, useState } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navItems = {
    '/': {
        name: 'Home',
    },
    '/about/overview': {
        name: 'About',
    },
    '/our-impact': {
        name: 'Our Impact',
    },
    '/contact': {
        name: 'Contact',
    },
    '/get-involved/volunteer': {
        name: 'Get Involved',
    }
}

export function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasPassedHero, setHasPassedHero] = useState(false);
    const [isPreview, setIsPreview] = useState(false);
    const transitionEase = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            if (params.get('preview') === 'true') setTimeout(() => setIsPreview(true), 0);
        }
    }, []);

    useEffect(() => {
        setTimeout(() => setIsMenuOpen(false), 0);
    }, [pathname]);

    useEffect(() => {
        const isHome = pathname === '/';

        if (!isHome) {
            setTimeout(() => setHasPassedHero(true), 0);
            return;
        }

        const heroSection = document.getElementById('hero-banner');

        if (!heroSection) {
            setTimeout(() => setHasPassedHero(false), 0);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setHasPassedHero(!entry.isIntersecting);
            },
            {
                root: null,
                threshold: 0,
                rootMargin: '-50px 0px 0px 0px',
            }
        );

        observer.observe(heroSection);

        return () => {
            observer.disconnect();
        };
    }, [pathname]);

    const isActiveRoute = (path: string): boolean => {
        if (path === '/') return pathname === '/';
        const baseRoute = path.split('/').slice(0, 2).join('/');
        return pathname.startsWith(baseRoute);
    };

    const getLinkClassName = (path: string, isActive: boolean, mobile = false) => {
        const isCallToAction = path === '/get-involved/volunteer';

        if (isCallToAction) {
            return `flex items-center justify-center px-4 py-1.5 rounded-full font-bold text-white 
                bg-blue-500 hover:bg-blue-600 shadow-md shadow-blue-500/20 active:scale-95
                transition-[background-color,transform,box-shadow] duration-200 ${mobile ? 'w-full text-sm' : ''}`;
        }

        return `px-4 py-2 text-sm font-medium rounded-full transition-[color,background-color] duration-200
            ${isActive
                ? 'text-blue-600 bg-white font-semibold'
                : 'text-gray-600 hover:bg-gray-50'
            }
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            ${mobile ? 'w-full text-left' : ''}`;
    };

    const isDocked = pathname !== '/' || hasPassedHero;

    if (isPreview) return null;

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50">
                <div
                    className={`mx-auto will-change-[width,max-width,margin-top] transition-all duration-200 ${transitionEase} ${isDocked ? 'mt-0 w-full max-w-[220rem]' : 'mt-4 w-[92%] max-w-5xl'
                        }`}
                >
                    <nav
                        className={`px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between will-change-[border-radius,box-shadow,background-color,backdrop-filter] transition-[border-radius,box-shadow,background-color,backdrop-filter] duration-200 ${transitionEase} ${isDocked
                                ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-md rounded-none'
                                : 'bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg'
                            }`}
                    >
                        {/* Logo */}
                        <Link href="/" className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
                            <div className="relative h-8 w-32">
                                <NextImage
                                    src="/branding/LOGO-word.png"
                                    alt="i-SUMAKSES Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1 lg:gap-2">
                            {Object.entries(navItems).map(([path, { name }]) => (
                                <Link
                                    key={path}
                                    href={path}
                                    className={getLinkClassName(path, isActiveRoute(path))}
                                >
                                    {name}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-nav-menu"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            {isMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </nav>

                    {/* Mobile Navigation Menu */}
                    <div
                        id="mobile-nav-menu"
                        className={`md:hidden overflow-hidden will-change-[max-height,opacity,transform] transition-[max-height,opacity,transform] duration-200 ${transitionEase} ${isMenuOpen
                                ? 'max-h-96 opacity-100 translate-y-0'
                                : 'max-h-0 opacity-0 -translate-y-1 pointer-events-none'
                            } ${isDocked
                                ? 'bg-white/95 border-b border-gray-200 shadow-md'
                                : 'mt-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg'
                            }`}
                        aria-hidden={!isMenuOpen}
                    >
                        <div className="px-4 py-3 space-y-2 flex flex-col">
                            {Object.entries(navItems).map(([path, { name }]) => (
                                <Link
                                    key={path}
                                    href={path}
                                    className={getLinkClassName(path, isActiveRoute(path), true)}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* Keep non-home content from hiding under the docked navbar */}
            {pathname !== '/' && <div aria-hidden="true" className="h-16"></div>}
        </>
    )
}