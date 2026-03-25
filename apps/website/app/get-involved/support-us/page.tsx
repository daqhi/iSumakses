import { createClient } from "@repo/supabase/client"
import { PageSection } from "@repo/supabase/types"
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    const supabase = createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/support-us').single();
    const sections = (page?.sections as unknown as PageSection[]) || [];
    const header = (sections.find(s => s.key === 'header')?.data as { subheading?: string }) || {};

    return {
        title: "Support Us",
        description: header.subheading || "Partner with i-SUMAKSES through sponsorships, resources, or opportunities that help expand our impact.",
    }
}

export const revalidate = 60;

export default async function SupportUsPage() {
    const supabase = createClient();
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
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">{heading}</h1>
                <p className="text-lg text-center text-maingray w-full md:w-3/4 lg:w-2/4 px-8 mt-4 whitespace-pre-wrap">
                    {subheading}
                </p>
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
                        Contact Us to Support
                    </a>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <button
                            disabled
                            className="bg-gray-400 text-white font-bold py-4 px-10 rounded-2xl cursor-not-allowed block text-center min-w-[250px]"
                        >
                            Support Form Coming Soon
                        </button>
                        <p className="text-sm text-gray-500 italic">We are currently updating our support channels. Please check back later!</p>
                    </div>
                )}
                {registrationUrl && registrationUrl !== "#" && (
                    <p className="text-sm text-gray-500 italic">You will be redirected to our official support inquiry form.</p>
                )}
            </div>
        </div>
    )
}
