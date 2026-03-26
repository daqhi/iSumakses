import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTiktok } from '@fortawesome/free-brands-svg-icons'
import { createClient } from '@repo/supabase/server'

export const revalidate = 60

async function getSiteSettings() {
    const supabase = await createClient()
    const { data } = await supabase.from('site_settings').select('key, value')
    if (!data) return { contact: {}, socials: {}, footer: {} }
    const map: Record<string, Record<string, string>> = {}
    for (const row of data as { key: string; value: Record<string, string> }[]) {
        map[row.key] = row.value
    }
    return {
        contact: map.contact ?? {},
        socials: map.socials ?? {},
        footer: map.footer ?? {},
    }
}

export default async function Footer() {
    const { contact, socials, footer } = await getSiteSettings()

    const email = contact.email || 'info@isumakses.org'
    const phone = contact.phone || '+254 700 123 456'
    const address = contact.address || 'Iligan City, Philippines'
    const tagline = footer.tagline || 'Empowering youth to become digitally smart and financially equipped.'
    const copyright = footer.copyright || `© ${new Date().getFullYear()} i-Sumakses. All rights reserved.`

    const facebookUrl = socials.facebook || 'https://www.facebook.com/isumakses'
    const instagramUrl = socials.instagram || 'https://www.instagram.com/isumakses'
    const tiktokUrl = socials.tiktok || 'https://www.tiktok.com/@isumakses'

    return (
        <div className="flex flex-col bg-[#00152A] text-white px-4 sm:px-8 md:px-16 lg:px-40 py-8 sm:py-10">
            <div className='flex flex-col md:flex-row md:justify-between gap-8 md:gap-12'>
                {/* Logo and Description */}
                <div className="w-full md:w-1/4">
                    <div className="flex flex-row items-center space-x-4">
                        <div className="relative h-12 sm:h-15 w-12 sm:w-15">
                            <Image src='/branding/LOGO.png' alt="i-Sumakses Logo" fill className="object-contain" />
                        </div>
                        <div className="relative h-6 sm:h-7 w-24 sm:w-28">
                            <Image src='/branding/LOGO-word.png' alt="i-Sumakses Logo" fill className="object-contain" />
                        </div>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 mt-4">{tagline}</p>
                </div>

                {/* Navigation Sections */}
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 md:gap-12 w-full md:w-3/4">
                    {/* Quick Links */}
                    <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-md">Quick Links</h3>
                        <nav className="text-xs sm:text-sm text-gray-300 mt-3 sm:mt-4">
                            <ul className="space-y-2">
                                <li><Link href="/about/overview" className="hover:underline">About Us</Link></li>
                                <li><Link href="/programs/upcoming" className="hover:underline">Programs</Link></li>
                                <li><Link href="/get-involved/join-us" className="hover:underline">Get Involved</Link></li>
                                <li><Link href="/contact" className="hover:underline">Contact</Link></li>
                            </ul>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-md">Contact</h3>
                        <nav className="text-xs sm:text-sm text-gray-300 font-light mt-3 sm:mt-4 space-y-2">
                            <div className="space-y-2">
                                <p className="flex items-center space-x-2">
                                    <Mail className="h-4 w-4 flex-shrink-0" />
                                    <a href={`mailto:${email}`} className="hover:underline">{email}</a>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <Phone className="h-4 w-4 flex-shrink-0" />
                                    <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="hover:underline">{phone}</a>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <MapPin className="h-4 w-4 flex-shrink-0" />
                                    <span>{address}</span>
                                </p>
                            </div>
                        </nav>
                    </div>

                    {/* Socials */}
                    <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-md">Socials</h3>
                        <nav className="text-xs sm:text-sm text-gray-300 font-light mt-3 sm:mt-4">
                            <div className="flex flex-row items-center space-x-4 h-8 text-gray-300">
                                <a href={facebookUrl} target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors duration-200">
                                    <Facebook className="h-5 w-5" />
                                </a>
                                <a href={instagramUrl} target="_blank" rel="noreferrer" className="hover:text-pink-500 transition-colors duration-200">
                                    <Instagram className="h-5 w-5" />
                                </a>
                                <a href={tiktokUrl} target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faTiktok} className="h-5 w-5" />
                                </a>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
            <hr className="h-px bg-gray-700 border-0 w-full mx-auto my-6 sm:my-7" />
            <p className="text-center text-xs sm:text-sm italic text-gray-300">{copyright}</p>
        </div>
    )
}