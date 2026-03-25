import { createClient } from "@repo/supabase/client"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/volunteer').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Volunteer Opportunities",
        description: header.subheading || "Make a difference by sharing your time, skills, and passion. Volunteer with iSumakses today.",
    }
}

export const revalidate = 60;

const defaultOpportunities = [
    { title: "Volunteer for events and programs", description: "Assist in organizing and facilitating workshops, webinars, and other events for our members." },
    { title: "Mentor fellow youth", description: "Share your knowledge and experience by mentoring other youth in your area of expertise." },
    { title: "Contribute to content creation", description: "Help create educational materials, blog posts, or social media content to support our mission." },
    { title: "Support outreach efforts", description: "Assist in spreading the word about i-SUMAKSES and recruiting new members and volunteers." },
    { title: "Provide administrative support", description: "Help with tasks such as data entry, email correspondence, and other organizational needs." }
]

export default async function VolunteerPage() {
    const supabase = createClient();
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
        parsedOpportunities = oppsSection.items.map((item: string) => {
            const parts = item.split('|');
            return {
                title: parts[0]?.trim() || '',
                description: parts[1]?.trim() || ''
            };
        });
    }

    const formTitle = form.title || "Volunteer Application Form";

    const { data: formSettings } = await supabase.from('site_settings').select('value').eq('key', 'form_urls').single();
    const formUrls = (formSettings?.value as Record<string, string>) || {};
    const registrationUrl = formUrls.volunteer || "#";

    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h2 className="text-4xl font-semibold text-color2 text-center">{heading}</h2>
                <p className="text-lg text-maingray w-full md:w-3/4 lg:w-2/4 px-8 mt-4 text-center whitespace-pre-wrap">
                    {subheading}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-8 lg:px-40">
                {parsedOpportunities.map((opportunity, index) => (
                    <div key={index} className="border border-gray-300 p-5 rounded-xl bg-gray-100">
                        <h2 className="text-lg font-semibold leading-none pb-2">{opportunity.title}</h2>
                        <p className="text-maingray text-sm pt-2">{opportunity.description}</p>
                    </div>
                ))}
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
                        Apply as Volunteer
                    </a>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <button
                            disabled
                            className="bg-gray-400 text-white font-bold py-4 px-10 rounded-2xl cursor-not-allowed block text-center min-w-[250px]"
                        >
                            Volunteer Apps Coming Soon
                        </button>
                        <p className="text-sm text-gray-500 italic">We are not currently accepting volunteer applications.</p>
                    </div>
                )}
                {registrationUrl && registrationUrl !== "#" && (
                    <p className="text-sm text-gray-500 italic">You will be redirected to our official volunteer form.</p>
                )}
            </div>
        </div>
    )
}