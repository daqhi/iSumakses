import { createStaticClient } from "@repo/supabase/static"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'
import { Calendar, Users, PenTool, Share2, ClipboardList, ArrowRight } from "lucide-react"

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/volunteer').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Volunteer Opportunities",
        description: header.subheading || "Make a difference by sharing your time, skills, and passion. Volunteer with i-Sumakses today.",
    }
}

export const revalidate = 300; // 5 minutes

const defaultOpportunities = [
    { title: "Volunteer for events and programs", description: "Assist in organizing and facilitating workshops, webinars, and other events for our members.", icon: Calendar },
    { title: "Mentor fellow youth", description: "Share your knowledge and experience by mentoring other youth in your area of expertise.", icon: Users },
    { title: "Contribute to content creation", description: "Help create educational materials, blog posts, or social media content to support our mission.", icon: PenTool },
    { title: "Support outreach efforts", description: "Assist in spreading the word about i-SUMAKSES and recruiting new members and volunteers.", icon: Share2 },
    { title: "Provide administrative support", description: "Help with tasks such as data entry, email correspondence, and other organizational needs.", icon: ClipboardList }
]

export default async function VolunteerPage() {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/volunteer').single();

    const sections = (page?.sections as unknown as PageSection[]) || [];
    const getSection = (key: string): { title?: string; items?: string[]; heading?: string; subheading?: string } =>
        (sections.find(s => s.key === key)?.data as { title?: string; items?: string[]; heading?: string; subheading?: string }) || {};

    const header = getSection('header');
    const oppsSection = getSection('opportunities');
    const form = getSection('form');

    const heading = header.heading || "Volunteer Opportunities";
    const subheading = header.subheading || "Make a difference by sharing your time, skills, and passion. Our volunteers are essential to delivering quality programs to youth across the Philippines.";

    let parsedOpportunities = defaultOpportunities;
    if (Array.isArray(oppsSection.items) && oppsSection.items.length > 0) {
        parsedOpportunities = oppsSection.items.map((item: string, index: number) => {
            const parts = item.split('|');
            // Cycle icons if more than default
            const Icon = defaultOpportunities[index % defaultOpportunities.length].icon;
            return {
                title: parts[0]?.trim() || '',
                description: parts[1]?.trim() || '',
                icon: Icon
            };
        });
    }

    const formTitle = form.title || "Volunteer Application Form";

    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.volunteer || "#";

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col items-center py-16 px-4">
                <h1 className="text-4xl md:text-5xl font-bold text-color2 text-center max-w-3xl leading-tight">{heading}</h1>
                <p className="text-lg md:text-xl text-maingray w-full md:w-3/4 lg:w-3/5 text-center whitespace-pre-wrap leading-relaxed">
                    {subheading}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8 lg:px-40 pb-20">
                {parsedOpportunities.map((opportunity, index) => (
                    <div 
                        key={index} 
                        className="group border border-gray-100 p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300">
                            <opportunity.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h2 className="text-xl font-bold text-color2 leading-tight pb-3 group-hover:text-blue-600 transition-colors duration-300">{opportunity.title}</h2>
                        <p className="text-maingray text-base leading-relaxed">{opportunity.description}</p>
                    </div>
                ))}
            </div>

            <div className="bg-blue-50/50 py-24 px-8">
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-8 text-center">
                    <div className="bg-white p-3 rounded-full shadow-md mb-2">
                        <Users className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-color2">{formTitle}</h2>
                    <p className="text-maingray text-lg max-w-2xl mb-4">
                        Ready to make an impact? Fill out our application form and our team will get back to you with the next steps.
                    </p>
                    
                    {registrationUrl && registrationUrl !== "#" ? (
                        <div className="flex flex-col items-center gap-4">
                            <a
                                href={registrationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-blue-600 text-white font-bold py-5 px-12 rounded-2xl hover:shadow-2xl hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3 text-lg"
                            >
                                Apply as Volunteer
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <p className="text-sm text-gray-500 flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                Applications are currently open
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-4">
                            <button
                                disabled
                                className="bg-gray-400 text-white font-bold py-5 px-12 rounded-2xl cursor-not-allowed flex items-center gap-3 text-lg"
                            >
                                Volunteer Apps Coming Soon
                            </button>
                            <p className="text-base text-gray-500 italic">We are not currently accepting volunteer applications. Please check back later!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}