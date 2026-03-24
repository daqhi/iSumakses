import { PartnersCard } from "@/app/components/partnersCard";
import { createClient } from "@repo/supabase/client";

export const revalidate = 60; // Keep it fresh

export default async function Partners() {
    const supabase = createClient();
    
    // Fetch published partners
    const { data: partners, error } = await supabase
        .from('partners')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true });

    const activePartners = partners || [];

    return (
        <div className="flex w-full flex-col items-center sm:px-10 space-y-10">
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Our Partners and Affiliations</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    We collaborate with leading organizations to amplify our impact and reach more 
                    Filipino youth with digital and financial literacy education.
                </p>
            </div>
<<<<<<< HEAD
            <div className="border flex w-full flex-wrap justify-center gap-2 sm:gap-8">
                {partners.map((partner) => (
                    <PartnersCard
                        key={partner.name}
                        name={partner.name}
                        type={partner.type}
                        imageSrc={partner.imageSrc}
                    />
                ))}
=======
            <div className="flex w-full flex-wrap justify-center gap-2 sm:gap-8">
                {activePartners.length > 0 ? (
                    activePartners.map((partner: any) => (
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
>>>>>>> main
            </div>
        </div>
    );
}