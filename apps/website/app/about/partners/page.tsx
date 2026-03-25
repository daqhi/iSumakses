import { PartnersCard } from "@/app/components/partnersCard";
import { createClient } from "@repo/supabase/client";
import { Partner } from "@repo/supabase/types"

export const metadata = {
    title: "Our Partners & Affiliations | iSumakses",
    description: "We collaborate with leading organizations like DICT, Huawei, and ITU to amplify our impact on Filipino youth digital literacy.",
}

export const revalidate = 60; // Keep it fresh

export default async function Partners() {
    const supabase = createClient();
    
    // Fetch published partners
    const { data } = await supabase
        .from('partners')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true });

    const activePartners = (data as unknown as Partner[]) || [];

    return (
        <div className="flex w-full flex-col items-center sm:px-10 space-y-10">
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Our Partners and Affiliations</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    We collaborate with leading organizations to amplify our impact and reach more 
                    Filipino youth with digital and financial literacy education.
                </p>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-2 sm:gap-8">
                {activePartners.length > 0 ? (
                    activePartners.map((partner) => (
                        <PartnersCard
                            key={partner.id}
                            name={partner.name}
                            type={partner.description || "Partner"} // Mapping description to type for UI
                            imageSrc={partner.logo}
                        />
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-500 w-full">
                        <p>No partners to display yet.</p>
                    </div>
                )}
            </div>
            <div>
                <p className="text-center text-gray-500 text-sm">
                    Interested in partnering with us? <a href="/contact" className="text-color1 hover:underline">Contact us</a> to explore collaboration opportunities.
                </p>
            </div>
        </div>
    );
}