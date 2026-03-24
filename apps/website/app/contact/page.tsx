
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { faTiktok } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { createClient } from "@repo/supabase/server";
import { FAQ } from "@repo/supabase/types";

export const revalidate = 60;

export default async function ContactPage() {
    const supabase = await createClient();


    const [faqsRes, settingsRes] = await Promise.all([
        supabase.from('faqs').select('*').eq('status', 'published').order('sort_order', { ascending: true }),
        supabase.from('site_settings').select('*')
    ]);

    const activeFaqs = (faqsRes.data as unknown as FAQ[]) || [];

    // Convert settings array to an object keyed by `key`
    const settings = (settingsRes.data || []).reduce((acc: Record<string, unknown>, row: { key: string; value: unknown }) => {
        acc[row.key] = row.value;
        return acc;
    }, {} as Record<string, unknown>);

    const contactInfo = (settings.contact as Record<string, string>) || {};
    const socials = (settings.socials as Record<string, string>) || {};

    const iconClass = "shrink-0 rounded-lg p-2.5 sm:p-3 md:p-4 h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16";
    const panelClass = "mt-4 sm:mt-5 rounded-xl border border-gray-300 p-4 sm:p-5 md:p-6";
    const sectionTitleClass = "text-2xl font-bold leading-tight sm:text-3xl md:text-4xl";
    const bodyTextClass = "text-sm text-maingray sm:text-base";

    return (
        <main className="min-h-screen bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12">
                <section className="w-full">
                    <h1 className={sectionTitleClass}>Get in Touch</h1>
                    <p className={`${bodyTextClass} pt-2`}>
                        We&apos;re here to help you with any questions or concerns you may have.
                    </p>
                    <p className={`${bodyTextClass} pb-2`}>
                        Reach out to us using the contact information below.
                    </p>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <Mail className={`${iconClass} bg-color2/10 text-color2`} />
                        <div className="min-w-0">
                            <h1 className="text-base font-semibold sm:text-lg">Email</h1>
                            <p className="pb-2 text-xs text-maingray sm:pb-3 sm:text-sm">Send us an email anytime.</p>
                            {contactInfo.email ? (
                                <a href={`mailto:${contactInfo.email}`} className="break-all text-sm text-blue-500 hover:underline sm:text-base">
                                    {contactInfo.email}
                                </a>
                            ) : (
                                <span className="text-sm text-gray-400 sm:text-base">contact@isumakses.org</span>
                            )}
                        </div>
                    </div>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <Phone className={`${iconClass} bg-color2/10 text-color2`} />
                        <div className="min-w-0">
                            <h1 className="text-base font-semibold sm:text-lg">Phone</h1>
                            <p className="pb-2 text-xs text-maingray sm:pb-3 sm:text-sm">Call us anytime.</p>
                            {contactInfo.phone ? (
                                <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="break-all text-sm text-blue-500 hover:underline sm:text-base">
                                    {contactInfo.phone}
                                </a>
                            ) : (
                                <span className="text-sm text-gray-400 sm:text-base">Not provided</span>
                            )}
                        </div>
                    </div>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <MapPin className={`${iconClass} bg-color2/10 text-color2`} />
                        <div className="min-w-0">
                            <h1 className="text-base font-semibold sm:text-lg">Address</h1>
                            <p className="pb-2 text-xs text-maingray sm:pb-3 sm:text-sm">Visit us at our office.</p>
                            <span className="block text-sm text-blue-500 sm:text-base">
                                {contactInfo.address || "Iligan City, Philippines"}
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 rounded-xl bg-color2/5 p-4 sm:mt-5 sm:gap-4 sm:p-5 md:p-6">
                        <h1 className="text-base font-semibold sm:text-lg">Office Hours</h1>
                        <div className="flex justify-between gap-3 text-xs text-maingray sm:text-sm md:text-base">
                            <p>Monday - Friday</p>
                            <p>9:00 AM - 5:00 PM</p>
                        </div>
                        <div className="flex justify-between gap-3 text-xs text-maingray sm:text-sm md:text-base">
                            <p>Saturday</p>
                            <p>10:00 AM - 2:00 PM</p>
                        </div>
                        <div className="flex justify-between gap-3 text-xs text-maingray sm:text-sm md:text-base">
                            <p>Sunday</p>
                            <p>Closed</p>
                        </div>
                    </div>
                </section>

                <section className="w-full">
                    <h1 className={sectionTitleClass}>Follow us on our Socials</h1>
                    <p className={`${bodyTextClass} pt-2`}>
                        See what we&apos;re up to via our social media channels.
                    </p>
                    <p className={`${bodyTextClass} pb-2`}>
                        Follow us for updates, news, and more.
                    </p>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <Facebook className={`${iconClass} bg-[#1877F2]/10 text-[#1877F2]`} />
                        <div className="flex min-w-0 flex-col justify-center">
                            <h1 className="text-base font-semibold sm:text-lg">Facebook</h1>
                            {socials.facebook ? (
                                <a href={socials.facebook} target="_blank" rel="noreferrer" className="max-w-[180px] truncate text-sm text-blue-500 hover:underline sm:max-w-[280px] sm:text-base md:max-w-[320px] lg:max-w-[380px]">
                                    {socials.facebook.replace('https://www.', '').replace('https://', '')}
                                </a>
                            ) : (
                                <span className="text-sm text-gray-400 sm:text-base">Not provided</span>
                            )}
                        </div>
                    </div>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <Instagram className={`${iconClass} bg-[#C13584]/10 text-[#C13584]`} />
                        <div className="flex min-w-0 flex-col justify-center">
                            <h1 className="text-base font-semibold sm:text-lg">Instagram</h1>
                            {socials.instagram ? (
                                <a href={socials.instagram} target="_blank" rel="noreferrer" className="max-w-[180px] truncate text-sm text-blue-500 hover:underline sm:max-w-[280px] sm:text-base md:max-w-[320px] lg:max-w-[380px]">
                                    {socials.instagram.replace('https://www.', '').replace('https://', '')}
                                </a>
                            ) : (
                                <span className="text-sm text-gray-400 sm:text-base">Not provided</span>
                            )}
                        </div>
                    </div>

                    <div className={`${panelClass} flex flex-row gap-3 sm:gap-4`}>
                        <FontAwesomeIcon icon={faTiktok} className={`${iconClass} inline-block bg-[#FE2C55]/10 text-[#FE2C55]`} />
                        <div className="flex min-w-0 flex-col justify-center">
                            <h1 className="text-base font-semibold sm:text-lg">TikTok</h1>
                            {socials.tiktok ? (
                                <a href={socials.tiktok} target="_blank" rel="noreferrer" className="max-w-[180px] truncate text-sm text-blue-500 hover:underline sm:max-w-[280px] sm:text-base md:max-w-[320px] lg:max-w-[380px]">
                                    {socials.tiktok.replace('https://www.', '').replace('https://', '')}
                                </a>
                            ) : (
                                <span className="text-sm text-gray-400 sm:text-base">Not provided</span>
                            )}
                        </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 rounded-xl bg-maingray/5 p-4 sm:mt-5 sm:gap-4 sm:p-5 md:p-6">
                        <h1 className="mb-1 text-base font-semibold sm:mb-2 sm:text-lg">Frequently Asked Questions</h1>

                        {activeFaqs.length > 0 ? (
                            <div className="space-y-3 sm:space-y-4">
                                {activeFaqs.map((faq: FAQ) => (
                                    <div key={faq.id} className="flex flex-col rounded-lg border border-gray-100 bg-white p-3 text-maingray shadow-sm sm:p-4">
                                        <p className="mb-1 text-sm font-bold text-black sm:text-base">{faq.question}</p>
                                        <p className="whitespace-pre-wrap text-xs text-gray-600 sm:text-sm md:text-base">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm italic text-gray-500">No FAQs available yet.</p>
                        )}
                    </div>
                </section>
            </div>
        </main>
    )
}
