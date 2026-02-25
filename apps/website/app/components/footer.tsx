import Link from 'next/link'
import { Mail, Phone, MapPin, Facebook, Instagram  } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTiktok } from '@fortawesome/free-brands-svg-icons'

export default function Footer() {
    return (
        <div className="flex flex-col bg-[#00152A] h-80 text-white px-40 py-10">
            <div className='flex px-20 flex-row justify-between py-10'>
                <div className="w-1/4">
                    <div className="flex flex-row items-center space-x-4">
                        <img src='/branding/LOGO.png' alt="iSumakses Logo" className="h-15 w-auto" />
                        <img src='/branding/LOGO-word.png' alt="iSumakses Logo" className="h-7 w-auto" />
                    </div>
                    <p className="text-xs text-gray-300 w-80 mt-4">Empowering youth to become digitally smart and financially equipped.</p>
                </div>

                <div className="flex flex-row justify-between ml-50 space-x-10 w-3/4 text-left text-white">
                    <div>
                        <h3 className="font-bold text-lg">Quick Links</h3>
                        <nav className="text-xs text-gray-300 mt-4">
                            <ul className="space-y-2">
                                <li><a href='/about'>About Us</a></li>
                                <li><a href='/programs'>Programs</a></li>
                                <li><a href='/get-involved'>Get Involved</a></li>
                            </ul>
                        </nav>
                    </div>
            
                    <div>
                        <h3 className="font-bold text-lg">Contact</h3>
                        <nav className="text-xs text-gray-300 font-light mt-4 space-y-2">
                            <div className="space-y-2">
                                <p className="flex items-center space-x-2">
                                    <Mail className="h-4 w-4" />
                                    <span>info@isumakses.org</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <Phone className="h-4 w-4" />
                                    <span>+254 700 123 456</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <MapPin className="h-4 w-4" />
                                    <span>Iligan City, Philippines</span>
                                </p>
                            </div>
                        </nav>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Socials</h3>
                        <nav className="text-xs text-gray-300 font-light mt-4 space-y-2">
                            <div className="space-y-2">
                                <p className="flex items-center space-x-2">
                                    <Facebook className="h-4 w-4" />
                                    <span>info@isumakses.org</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <Instagram className="h-4 w-4" />
                                    <span>+254 700 123 456</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <FontAwesomeIcon icon={faTiktok} className="h-4 w-4" />
                                    <span>Iligan City, Philippines</span>
                                </p>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
            <hr className="bg-gray-100 w-full mx-auto" />
            <p className="text-center text-gray-300 py-4">© {new Date().getFullYear()} iSumakses. All rights reserved.</p>
        </div>
    )
}