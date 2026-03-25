import { createClient } from "@repo/supabase/client"
import { PageSection } from "@repo/supabase/types"

export const revalidate = 60;

const defaultWorkshops = [
    "Basic to advanced digital skills training",
    "Career guidance and mentorship sessions",
    "Entrepreneurship and financial literacy workshops",
    "Mental health and well-being programs",
    "Leadership and personal development seminars",
]

const defaultTypes = [
    { title: "Digital Literacy Workshops", items: defaultWorkshops },
    { title: "Financial Empowerment Programs", items: defaultWorkshops },
    { title: "Leadership Development", items: defaultWorkshops },
]

export default async function BookUsPage() {
    const supabase = createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', 'get-involved/book-us').single();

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

    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">{heading}</h1>
                <p className="text-lg text-center text-maingray w-full md:w-3/4 lg:w-2/4 px-8 mt-4 whitespace-pre-wrap">
                    {subheading}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-8 lg:px-40">
                {workshopTypes.map((type, index) => (
                    <div key={index} className="border border-gray-300 rounded-xl p-5">
                        <h1 className="text-lg font-semibold mb-4">{type.title}</h1>
                        <ul className="list-none m-0 p-0">
                            {Array.isArray(type.items) && type.items.map((item: string, i: number) => (
                                <li key={i} className="py-1 px-5 text-maingray text-sm list-disc ml-4">{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}