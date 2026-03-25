import { Check } from "lucide-react"
import { createClient } from "@repo/supabase/client"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/partner-with-us').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Partner With Us",
        description: header.subheading || "Collaborate with iSumakses to amplify our impact and reach more Filipino youth.",
    }
}

export const revalidate = 60;

const defaultOpportunities = [
    { title: "Corporate Partnerships", description: "CSR programs, employee engagement, and sponsorships" },
    { title: "Educational Institutions", description: "School programs, student activities, and curriculum integration" },
    { title: "Nonprofit Organizations", description: "Collaborate on community projects and joint initiatives" }
]

const defaultOffers = [
    { title: "Brand Visibility", description: "Showcase your commitment to youth empowerment through co-branded materials and recognition on our platforms." },
    { title: "Networking Opportunities", description: "Connect with other like-minded organizations and expand your network within the youth development ecosystem." },
    { title: "Impactful Collaboration", description: "Work together on meaningful projects that create real change in the lives of Filipino youth." }
]

function parseList(items: string[], defaults: { title: string, description: string }[]) {
    if (!Array.isArray(items) || items.length === 0) return defaults;
    return items.map((item: string) => {
        const parts = item.split('|');
        return {
            title: parts[0]?.trim() || '',
            description: parts[1]?.trim() || ''
        };
    });
}

export default async function PartnerWithUsPage() {
    const supabase = createClient();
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
    const offers = parseList(offersSection.items || [], defaultOffers);

    const formTitle = getSection('form').title || "Partnership Inquiry Form";
    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.partner_with_us || "#";

    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">{heading}</h1>
                <p className="text-lg text-center text-maingray w-full md:w-3/4 lg:w-2/4 px-8 mt-4 whitespace-pre-wrap">
                    {subheading}
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 px-8 lg:px-40">
                <div className="border border-gray-300 p-5 rounded-xl bg-gray-100 w-full lg:w-2/4 mx-auto">
                    <h2 className="font-semibold pb-4">{oppsTitle}</h2>
                    {opportunities.map((opp, index) => (
                        <div key={index}>
                            <div className="border-l-4 border-color1 px-3">
                                <h3 className="text-sm font-bold">{opp.title}</h3>
                                <p className="text-sm text-maingray mb-4">{opp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-full lg:w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h2 className="font-semibold">{offersTitle}</h2>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {offers.map((offer, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <Check className="w-5 h-5 text-color2 flex-shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-semibold block">{offer.title}</span>
                                    <span className="text-gray-600 block">{offer.description}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center px-8 lg:px-20 py-20 gap-6">
                <h2 className="text-2xl font-bold text-center text-color2">{formTitle}</h2>
                {registrationUrl && registrationUrl !== "#" ? (
                    <a
                        href={registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-color2 text-white font-bold py-4 px-10 rounded-2xl hover:shadow-lg hover:bg-color1 transition-all duration-300 transform hover:-translate-y-1 block text-center min-w-[250px]"
                    >
                        Inquire for Partnership
                    </a>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <button
                            disabled
                            className="bg-gray-400 text-white font-bold py-4 px-10 rounded-2xl cursor-not-allowed block text-center min-w-[250px]"
                        >
                            Partnership Forms Coming Soon
                        </button>
                        <p className="text-sm text-gray-500 italic">Please contact us directly for partnership inquiries.</p>
                    </div>
                )}
                {registrationUrl && registrationUrl !== "#" && (
                    <p className="text-sm text-gray-500 italic">You will be redirected to our partnership inquiry form.</p>
                )}
            </div>
        </div>
    )
}
