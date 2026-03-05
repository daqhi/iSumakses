import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { faTiktok } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";


export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white flex flex-row space-x-10 px-30 py-20">
            <section className="w-1/2">
                <h1 className="font-bold text-3xl">Get in Touch</h1>
                <p className="text-maingray pt-2">
                    We're here to help you with any questions or concerns you may have. 
                </p>
                <p className="text-maingray pb-2">
                    Reach out to us using the contact information below.
                </p>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Mail className="text-color2 inline-block mr-2 h-20 w-20 rounded-lg bg-color2/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Email</h1>
                        <p className="text-maingray text-sm pb-3">Send us an email anytime.</p>
                        <a href="mailto:contact@isumakses.org" className="text-blue-500 hover:underline">
                            contact@isumakses.org
                        </a>
                    </div>
                </div>
                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Phone className="text-color2 inline-block mr-2 h-20 w-20 rounded-lg bg-color2/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Phone</h1>
                        <p className="text-maingray text-sm pb-3">Call us anytime.</p>
                        <a href="tel:+1234567890" className="text-blue-500 hover:underline">
                            +1 (234) 567-890
                        </a>
                    </div>
                </div>
                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <MapPin className="text-color2 inline-block mr-2 h-20 w-20 rounded-lg bg-color2/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Address</h1>
                        <p className="text-maingray text-sm pb-3">Visit us at our office.</p>
                        <a className="text-blue-500">
                            Tibanga, Iligan City 9200, Philippines
                        </a>
                    </div>
                </div>

                <div className="flex flex-col bg-color2/5 rounded-xl p-7 gap-4 mt-5">
                    <h1 className="text-lg font-semibold">Office Hours</h1>
                    <div className="text-maingray text-sm flex justify-between">
                        <p>Monday - Friday</p>
                        <p>9:00 AM - 5:00 PM</p>
                    </div>
                    <div className="text-maingray text-sm flex justify-between">
                        <p>Saturday</p>
                        <p>10:00 AM - 2:00 PM</p>
                    </div>
                    <div className="text-maingray text-sm flex justify-between">
                        <p>Sunday</p>
                        <p>Closed</p>
                    </div>
                </div>
            </section>

            <section className="w-1/2">
                <h1 className="font-bold text-3xl">Follow us on our Socials</h1>
                <p className="text-maingray pt-2">
                    See what we're up to via our social media channels.
                </p>
                <p className="text-maingray pb-2">
                    Follow us for updates, news, and more.
                </p>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Facebook className="text-[#1877F2] inline-block mr-2 h-15 w-15 rounded-lg bg-[#1877F2]/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Facebook</h1>
                        <a href="https://www.facebook.com/isumakses_ph" className="text-blue-500 hover:underline">
                            www.facebook.com/isumakses_ph
                        </a>
                    </div>
                </div>
                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Instagram className="text-[#C13584] inline-block mr-2 h-15 w-15 rounded-lg bg-[#C13584]/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Instagram</h1>
                        <a href="https://www.instagram.com/isumakses_ph" className="text-blue-500 hover:underline">
                            www.instagram.com/isumakses_ph
                        </a>
                    </div>
                </div>
                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <FontAwesomeIcon icon={faTiktok} className="text-[#FE2C55] inline-block mr-2 h-15 w-15 rounded-lg bg-[#FE2C55]/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">TikTok</h1>
                        <a href="https://www.tiktok.com/@isumakses_ph" className="text-blue-500 hover:underline">
                            www.tiktok.com/@isumakses_ph
                        </a>
                    </div>
                </div>

                <div className="flex flex-col bg-maingray/5 rounded-xl p-7 gap-4 mt-5">
                    <h1 className="text-lg font-semibold">Frequently Asked Questions</h1>
                    <div className="text-maingray text-sm flex flex-col">
                        <p className="text-black font-bold">How do I become a member?</p>
                        <p>Visit our <Link href="/get-involved" className="text-blue-500 hover:underline">Get Involved</Link> page and fill out the membership form.</p>
                    </div>
                    <div className="text-maingray text-sm flex flex-col">
                        <p className="text-black font-bold">Are your programs free?</p>
                        <p>Most of our programs are free for members. Some specialized bootcamps may have a minimal fee to cover materials.</p>
                    </div>
                    <div className="text-maingray text-sm flex flex-col">
                        <p className="text-black font-bold">Can my organization partner with you?</p>
                        <p>Absolutely! We welcome partnerships. Please fill out the partnership inquiry form on our <Link href="/get-involved" className="text-blue-500 hover:underline">Get Involved</Link> page.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}