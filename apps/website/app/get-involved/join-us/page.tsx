import { Check, Dot } from "lucide-react"
import { createClient } from "@repo/supabase/client"
import { PageSection } from "@repo/supabase/types"

export const revalidate = 60;

const defaultBenefits = [
    "Free access to all workshops and webinars",
    "Priority registration for bootcamps and events",
    "Access to online learning resources",
    "Networking opportunities with peers nationwide",
    "Certificate of membership",
    "Mentorship from industry professionals"
]

const defaultRequirements = [
    "Filipino youth aged 15-30",
    "Passion for learning and self-improvement",
    "Commitment to attending programs and events",
    "Willingness to engage with the community",
    "Access to a device with internet connection"
]

export default async function JoinUsPage() {
    const supabase = createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/join-us').single();

    const sections = (page?.sections as unknown as PageSection[]) || [];
    const getSection = (key: string): { title?: string; items?: string[]; heading?: string; subheading?: string } => 
        (sections.find(s => s.key === key)?.data as { title?: string; items?: string[]; heading?: string; subheading?: string }) || {};

    const header = getSection('header');
    const benefits = getSection('benefits');
    const requirements = getSection('requirements');
    const form = getSection('form');

    const heading = header.heading || "Become a Member";
    const subheading = header.subheading || "Membership is free and open to all Filipino youth aged 15-30. Join us to access exclusive programs, resources, and a supportive community.";
    
    const benefitsTitle = benefits.title || "Member Benefits";
    const benefitsItems = Array.isArray(benefits.items) && benefits.items.length > 0 ? benefits.items : defaultBenefits;
    
    const requirementsTitle = requirements.title || "Membership Requirements";
    const requirementsItems = Array.isArray(requirements.items) && requirements.items.length > 0 ? requirements.items : defaultRequirements;

    const formTitle = form.title || "Membership Application Form";

    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">{heading}</h1>
                <p className="text-lg text-center text-gray-700 w-3/4 mt-4 whitespace-pre-wrap">{subheading}</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 px-8 lg:px-20">
                <div className="w-full lg:w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="text-lg font-semibold">{benefitsTitle}</h1>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {benefitsItems.map((benefit: string, index: number) => (
                            <li key={index} className="flex items-start gap-2">
                                <Check className="w-5 h-5 text-color2 flex-shrink-0" />
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="w-full lg:w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="text-lg font-semibold">{requirementsTitle}</h1>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {requirementsItems.map((req: string, index: number) => (
                            <li key={index} className="flex items-start gap-2">
                                <Dot className="w-5 h-5 text-color2 flex-shrink-0" />
                                <span>{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex flex-row gap-10 px-8 lg:px-20 py-10">
                <form className="w-full border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="text-lg font-semibold text-center">{formTitle}</h1>
                </form>
            </div>
        </div>
    )
}