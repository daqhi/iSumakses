"use client";

import Link from 'next/link'
import { useRouter } from "next/navigation";
import { Mail, Phone, MapPin, Facebook, Instagram  } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTiktok } from '@fortawesome/free-brands-svg-icons'

export default function Footer() {
    const router = useRouter();
    return (
        <div className="flex flex-col bg-[#00152A] text-white px-4 sm:px-8 md:px-16 lg:px-40 py-8 sm:py-10">
            <div className='flex flex-col md:flex-row md:justify-between gap-8 md:gap-12'>
                {/* Logo and Description */}
                <div className="w-full md:w-1/4">
                    <div className="flex flex-row items-center space-x-4">
                        <img src='/branding/LOGO.png' alt="iSumakses Logo" className="h-12 sm:h-15 w-auto" />
                        <img src='/branding/LOGO-word.png' alt="iSumakses Logo" className="h-6 sm:h-7 w-auto" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 mt-4">Empowering youth to become digitally smart and financially equipped.</p>
                </div>

                {/* Navigation Sections */}
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 md:gap-12 w-full md:w-3/4">
                    {/* Quick Links */}
                    <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-md">Quick Links</h3>
                        <nav className="text-xs sm:text-sm text-gray-300 mt-3 sm:mt-4">
                            <ul className="space-y-2">
                                <li><button onClick={() => router.push('/about/history')} className="hover:underline cursor-pointer">About Us</button></li>
                                <li><button onClick={() => router.push('/programs/upcoming')} className="hover:underline cursor-pointer">Programs</button></li>
                                <li><button onClick={() => router.push('/get-involved/join-us')} className="hover:underline cursor-pointer">Get Involved</button></li>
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
                                    <span>info@isumakses.org</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <Phone className="h-4 w-4 flex-shrink-0" />
                                    <span>+254 700 123 456</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <MapPin className="h-4 w-4 flex-shrink-0" />
                                    <span>Iligan City, Philippines</span>
                                </p>
                            </div>
                        </nav>
                    </div>

                    {/* Socials */}
                    <div className="flex-1">
                        <h3 className="font-bold text-sm sm:text-md">Socials</h3>
                        <nav className="text-xs sm:text-sm text-gray-300 font-light mt-3 sm:mt-4">
                            <div className="flex flex-row items-center space-x-4 h-8 text-gray-300">
                                <button onClick={() => router.push('https://www.facebook.com/isumakses')} className="hover:text-blue-500 transition-colors duration-200">
                                    <Facebook className="h-5 w-5" />
                                </button>
                                <button onClick={() => router.push('https://www.instagram.com/isumakses')} className="hover:text-pink-500 transition-colors duration-200">
                                    <Instagram className="h-5 w-5" />
                                </button>
                                <button onClick={() => router.push('https://www.tiktok.com/@isumakses')} className="hover:text-red-500 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faTiktok} className="h-5 w-5" />
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
            <hr className="h-px bg-gray-700 border-0 w-full mx-auto my-6 sm:my-7" />
            <p className="text-center text-xs sm:text-sm italic text-gray-300">© {new Date().getFullYear()} iSumakses. All rights reserved.</p>
        </div>
    )
}