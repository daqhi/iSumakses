import { createStaticClient } from "@repo/supabase/static"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'
import { Heart, Gift, MessageCircle, ArrowRight } from "lucide-react"

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/support-us').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Support Us",
        description: header.subheading || "Partner with i-SUMAKSES through sponsorships, resources, or opportunities that help expand our impact.",
    }
}

export const revalidate = 300; // 5 minutes

const defaultSupportWays = [
    { title: "Financial Contributions", description: "Direct donations to fund our programs and reach more communities.", icon: Gift },
    { title: "Resource Sharing", description: "Donate equipment, software, or learning materials for our workshops.", icon: Heart },
    { title: "Professional Inquiries", description: "Reach out for corporate social responsibility (CSR) collaborations.", icon: MessageCircle }
]

export default async function SupportUsPage() {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/support-us').single();

    const sections = (page?.sections as unknown as PageSection[]) || [];
    const getSection = (key: string): { title?: string; items?: string[]; heading?: string; subheading?: string } =>
        (sections.find(s => s.key === key)?.data as { title?: string; items?: string[]; heading?: string; subheading?: string }) || {};

    const header = getSection('header');
    const form = getSection('form');

    const heading = header.heading || "Support our Initiatives";
    const subheading = header.subheading || "Partner with us through sponsorships, resources, or opportunities that help expand our impact. We welcome collaborations that align with our mission to empower Filipino youth.";

    const formTitle = form.title || "Support Inquiry Form";
    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.support_us || "#";

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col items-center py-16 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-color2 max-w-3xl leading-tight">{heading}</h1>
                <p className="text-lg md:text-xl text-maingray w-full md:w-3/4 lg:w-3/5 whitespace-pre-wrap leading-relaxed">
                    {subheading}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8 lg:px-40 pb-20">
                {defaultSupportWays.map((way, index) => (
                    <div 
                        key={index} 
                        className="group border border-gray-100 p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300">
                            <way.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h2 className="text-xl font-bold text-color2 leading-tight pb-3 group-hover:text-blue-600 transition-colors duration-300">{way.title}</h2>
                        <p className="text-maingray text-base leading-relaxed">{way.description}</p>
                    </div>
                ))}
            </div>

            <div className="bg-blue-50/50 py-24 px-8">
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-8 text-center">
                    <div className="bg-white p-3 rounded-full shadow-md mb-2">
                        <Heart className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-color2">{formTitle}</h2>
                    <p className="text-maingray text-lg max-w-2xl mb-4">
                        Join us in our mission to empower the next generation. Your support makes our programs possible.
                    </p>
                    {registrationUrl && registrationUrl !== "#" ? (
                        <div className="flex flex-col items-center gap-4">
                            <a
                                href={registrationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-blue-600 text-white font-bold py-5 px-12 rounded-2xl hover:shadow-2xl hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3 text-lg"
                            >
                                Contact Us to Support
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <p className="text-sm text-gray-500 italic">You will be redirected to our official support inquiry form.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-4">
                            <button
                                disabled
                                className="bg-gray-400 text-white font-bold py-5 px-12 rounded-2xl cursor-not-allowed flex items-center gap-3 text-lg"
                            >
                                Support Form Coming Soon
                            </button>
                            <p className="text-base text-gray-500 italic">We are currently updating our support channels. Please check back later!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
