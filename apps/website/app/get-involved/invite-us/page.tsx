import { createStaticClient } from "@repo/supabase/static"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'
import { Sparkles, GraduationCap, Users, CheckCircle2, ArrowRight } from "lucide-react"

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/invite-us').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Invite Us",
        description: header.subheading || "Invite i-Sumakses to conduct programs at your school, organization, or community.",
    }
}

export const revalidate = 300; // 5 minutes

const defaultWorkshops = [
    "Basic to advanced digital skills training",
    "Career guidance and mentorship sessions",
    "Entrepreneurship and financial literacy workshops",
    "Mental health and well-being programs",
    "Leadership and personal development seminars",
]

const icons = [Sparkles, GraduationCap, Users];

const defaultTypes = [
    { title: "Digital Literacy Workshops", items: defaultWorkshops },
    { title: "Financial Empowerment Programs", items: defaultWorkshops },
    { title: "Leadership Development", items: defaultWorkshops },
]

export default async function InviteUsPage() {
    const supabase = createStaticClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/invite-us').single();

    const sections = (page?.sections as unknown as PageSection[]) || [];
    const getSection = (key: string): { title?: string; items?: string[]; heading?: string; subheading?: string } =>
        (sections.find(s => s.key === key)?.data as { title?: string; items?: string[]; heading?: string; subheading?: string }) || {};

    const header = getSection('header');
    const cat1 = getSection('category_1');
    const cat2 = getSection('category_2');
    const cat3 = getSection('category_3');

    const heading = header.heading || "Book Our Programs";
    const subheading = header.subheading || "Invite i-SUMAKSES to conduct programs at your school, organization, or community. We customize our workshops to meet your specific needs.";

    const workshopTypes = [];

    if (sections.length > 0) {
        if (cat1.title || (cat1.items && cat1.items.length > 0)) {
            workshopTypes.push({ title: cat1.title, items: cat1.items || [] });
        }
        if (cat2.title || (cat2.items && cat2.items.length > 0)) {
            workshopTypes.push({ title: cat2.title, items: cat2.items || [] });
        }
        if (cat3.title || (cat3.items && cat3.items.length > 0)) {
            workshopTypes.push({ title: cat3.title, items: cat3.items || [] });
        }
    } else {
        workshopTypes.push(...defaultTypes);
    }

    const formTitle = getSection('form').title || "Program Booking Form";
    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.invite_us || formUrls.book_us || "#";

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col items-center py-16 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-color2 max-w-3xl leading-tight">{heading}</h1>
                <p className="text-lg md:text-xl text-maingray w-full md:w-3/4 lg:w-3/5 whitespace-pre-wrap leading-relaxed">
                    {subheading}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8 lg:px-40 pb-20">
                {workshopTypes.map((type, index) => {
                    const Icon = icons[index % icons.length];
                    return (
                        <div 
                            key={index} 
                            className="group border border-gray-100 p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300">
                                <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h2 className="text-xl font-bold text-color2 leading-tight pb-4 group-hover:text-blue-600 transition-colors duration-300">{type.title}</h2>
                            <ul className="space-y-3">
                                {Array.isArray(type.items) && type.items.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3 group/item">
                                        <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0 group-hover/item:text-blue-600 transition-colors" />
                                        <span className="text-maingray text-sm leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )
                })}
            </div>

            <div className="bg-blue-50/50 py-24 px-8 mt-10">
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-8 text-center">
                    <div className="bg-white p-4 rounded-full shadow-lg mb-2">
                        <GraduationCap className="w-10 h-10 text-blue-600" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-color2 leading-tight">{formTitle}</h2>
                    <p className="text-maingray text-lg md:text-xl max-w-2xl mb-4 leading-relaxed">
                        Ready to bring our programs to your community? Let&apos;s collaborate to inspire and empower more youth together.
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