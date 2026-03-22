// @ts-nocheck
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { faTiktok } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { createClient } from "@repo/supabase/client";

export const revalidate = 60; // Keep it fresh

export default async function ContactPage() {
    const supabase = createClient();
    
    const [faqsRes, settingsRes] = await Promise.all([
        supabase.from('faqs').select('*').eq('status', 'published').order('sort_order', { ascending: true }),
        supabase.from('site_settings').select('*')
    ]);

    const activeFaqs = faqsRes.data || [];
    
    // Convert settings array to an object keyed by `key`
    const settings = (settingsRes.data || []).reduce((acc: any, row: any) => {
        acc[row.key] = row.value;
        return acc;
    }, {});

    const contactInfo = settings.contact || {};
    const socials = settings.socials || {};

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row gap-10 px-8 sm:px-30 py-20">
            <section className="w-full md:w-1/2">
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
                        {contactInfo.email ? (
                            <a href={`mailto:${contactInfo.email}`} className="text-blue-500 hover:underline">
                                {contactInfo.email}
                            </a>
                        ) : (
                            <span className="text-gray-400">contact@isumakses.org</span>
                        )}
                    </div>
                </div>
                
                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Phone className="text-color2 inline-block mr-2 h-20 w-20 rounded-lg bg-color2/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Phone</h1>
                        <p className="text-maingray text-sm pb-3">Call us anytime.</p>
                        {contactInfo.phone ? (
                            <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-blue-500 hover:underline">
                                {contactInfo.phone}
                            </a>
                        ) : (
                            <span className="text-gray-400">Not provided</span>
                        )}
                    </div>
                </div>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <MapPin className="text-color2 inline-block mr-2 h-20 w-20 rounded-lg bg-color2/10 p-4" />
                    <div>
                        <h1 className="text-lg font-semibold">Address</h1>
                        <p className="text-maingray text-sm pb-3">Visit us at our office.</p>
                        <span className="text-blue-500 block">
                            {contactInfo.address || "Iligan City, Philippines"}
                        </span>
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

            <section className="w-full md:w-1/2">
                <h1 className="font-bold text-3xl">Follow us on our Socials</h1>
                <p className="text-maingray pt-2">
                    See what we're up to via our social media channels.
                </p>
                <p className="text-maingray pb-2">
                    Follow us for updates, news, and more.
                </p>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Facebook className="text-[#1877F2] inline-block mr-2 h-15 w-15 rounded-lg bg-[#1877F2]/10 p-4" />
                    <div className="flex flex-col justify-center">
                        <h1 className="text-lg font-semibold">Facebook</h1>
                        {socials.facebook ? (
                            <a href={socials.facebook} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate max-w-[200px] sm:max-w-[300px]">
                                {socials.facebook.replace('https://www.', '').replace('https://', '')}
                            </a>
                        ) : (
                            <span className="text-gray-400">Not provided</span>
                        )}
                    </div>
                </div>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <Instagram className="text-[#C13584] inline-block mr-2 h-15 w-15 rounded-lg bg-[#C13584]/10 p-4" />
                    <div className="flex flex-col justify-center">
                        <h1 className="text-lg font-semibold">Instagram</h1>
                        {socials.instagram ? (
                            <a href={socials.instagram} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate max-w-[200px] sm:max-w-[300px]">
                                {socials.instagram.replace('https://www.', '').replace('https://', '')}
                            </a>
                        ) : (
                            <span className="text-gray-400">Not provided</span>
                        )}
                    </div>
                </div>

                <div className="flex flex-row border border-gray-300 rounded-xl p-7 gap-4 mt-5">
                    <FontAwesomeIcon icon={faTiktok} className="text-[#FE2C55] inline-block mr-2 h-15 w-15 rounded-lg bg-[#FE2C55]/10 p-4" />
                    <div className="flex flex-col justify-center">
                        <h1 className="text-lg font-semibold">TikTok</h1>
                        {socials.tiktok ? (
                            <a href={socials.tiktok} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate max-w-[200px] sm:max-w-[300px]">
                                {socials.tiktok.replace('https://www.', '').replace('https://', '')}
                            </a>
                        ) : (
                            <span className="text-gray-400">Not provided</span>
                        )}
                    </div>
                </div>

                <div className="flex flex-col bg-maingray/5 rounded-xl p-7 gap-4 mt-5">
                    <h1 className="text-lg font-semibold mb-2">Frequently Asked Questions</h1>
                    
                    {activeFaqs.length > 0 ? (
                        <div className="space-y-4">
                            {activeFaqs.map((faq: any) => (
                                <div key={faq.id} className="text-maingray text-sm flex flex-col p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                    <p className="text-black font-bold mb-1">{faq.question}</p>
                                    <p className="text-gray-600 whitespace-pre-wrap">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">No FAQs available yet.</p>
                    )}
                </div>
            </section>
        </div>
    )
}