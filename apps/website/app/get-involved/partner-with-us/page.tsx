import { Check, Handshake, Globe, Award, ArrowRight } from "lucide-react"
import { createStaticClient } from "@repo/supabase/static"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/partner-with-us').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Partner With Us",
        description: header.subheading || "Collaborate with i-Sumakses to amplify our impact and reach more Filipino youth.",
    }
}

export const revalidate = 300; // 5 minutes

const defaultOpportunities = [
    { title: "Corporate Partnerships", description: "CSR programs, employee engagement, and sponsorships", icon: Handshake },
    { title: "Educational Institutions", description: "School programs, student activities, and curriculum integration", icon: Globe },
    { title: "Nonprofit Organizations", description: "Collaborate on community projects and joint initiatives", icon: Award }
]

const defaultOffers = [
    { title: "Brand Visibility", description: "Showcase your commitment to youth empowerment through co-branded materials and recognition on our platforms." },
    { title: "Networking Opportunities", description: "Connect with other like-minded organizations and expand your network within the youth development ecosystem." },
    { title: "Impactful Collaboration", description: "Work together on meaningful projects that create real change in the lives of Filipino youth." }
]

function parseList(items: string[], defaults: { title: string, description: string, icon?: any }[]) {
    if (!Array.isArray(items) || items.length === 0) return defaults;
    return items.map((item: string, index: number) => {
        const parts = item.split('|');
        return {
            title: parts[0]?.trim() || '',
            description: parts[1]?.trim() || '',
            icon: defaults[index % defaults.length].icon
        };
    });
}

export default async function PartnerWithUsPage() {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/partner-with-us').single();

    const sections = (page?.sections as unknown as PageSection[]) || [];
    const getSection = (key: string): { title?: string; items?: string[]; heading?: string; subheading?: string } =>
        (sections.find(s => s.key === key)?.data as { title?: string; items?: string[]; heading?: string; subheading?: string }) || {};

    const header = getSection('header');
    const oppsSection = getSection('opportunities');
    const offersSection = getSection('offers');

    const heading = header.heading || "Partner With i-SUMAKSES";
    const subheading = header.subheading || "We're always looking for organizations that share our vision. Let's work together to create greater impact for Filipino youth.";

    const oppsTitle = oppsSection.title || "Partnership Opportunities";
    const opportunities = parseList(oppsSection.items || [], defaultOpportunities);

    const offersTitle = offersSection.title || "What We Offer";
    const offers = parseList(offersSection.items || [], defaultOffers as any);

    const formTitle = getSection('form').title || "Partnership Inquiry Form";
    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.partner_with_us || "#";

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col items-center py-16 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-color2 max-w-3xl leading-tight">{heading}</h1>
                <p className="text-lg md:text-xl text-maingray w-full md:w-3/4 lg:w-3/5 whitespace-pre-wrap leading-relaxed">
                    {subheading}
                </p>
            </div>

            <div className="px-8 lg:px-40 pb-20">
                <h2 className="text-2xl font-bold text-color2 mb-10 text-center">{oppsTitle}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {opportunities.map((opp, index) => (
                        <div 
                            key={index} 
                            className="group border border-gray-100 p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300">
                                <opp.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-color2 leading-tight pb-3 group-hover:text-blue-600 transition-colors duration-300">{opp.title}</h3>
                            <p className="text-maingray text-base leading-relaxed">{opp.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gray-50/80 py-20 px-8 lg:px-40">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-color2 mb-12 text-center">{offersTitle}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {offers.map((offer, index) => (
                            <div key={index} className="flex flex-col gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-200">
                                        <Check className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="font-bold text-lg text-color2">{offer.title}</span>
                                </div>
                                <p className="text-maingray leading-relaxed pl-11">{offer.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-blue-50/50 py-24 px-8 text-white">
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-8 text-center">
                    <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm mb-2">
                        <Handshake className="w-10 h-10 text-blue-600" />
                    </div>
                    <h2 className="text-3xl md:text-5xl text-blue-600 font-bold">{formTitle}</h2>
                    <p className="text-maingray text-lg md:text-xl max-w-2xl mb-4">
                        Let&apos;s build the future together. Reach out to start a conversation about how we can collaborate.
                    </p>
                    {registrationUrl && registrationUrl !== "#" ? (
                        <div className="flex flex-col items-center gap-4">
                            <a
                                href={registrationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-blue-600 text-white font-bold py-5 px-12 rounded-2xl hover:shadow-2xl hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3 text-lg"
                            >
                                Book a Program
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <p className="text-sm text-gray-500 italic">You will be redirected to our official program booking form.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-4">
                            <button
                                disabled
                                className="bg-gray-400 text-white font-bold py-5 px-12 rounded-2xl cursor-not-allowed flex items-center gap-3 text-lg"
                            >
                                Booking Form Coming Soon
                            </button>
                            <p className="text-base text-gray-500 italic">We are not currently accepting booking requests. Please check back later!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}