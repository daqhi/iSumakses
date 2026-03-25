import { OfficersCard } from "@/app/components/officersCard";
import { createClient } from "@repo/supabase/client";
import { Officer } from "@repo/supabase/types"

export const metadata = {
    title: "Our Leadership Team | iSumakses",
    description: "Meet the dedicated individuals leading i-SUMAKSES towards our vision of empowered Filipino youth in the digital age.",
}

export const revalidate = 60; // Keep it fresh

export default async function Officers() {
    const supabase = createClient();
    
    // Fetch published officers
    const { data } = await supabase
        .from('officers')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true });

    const activeOfficers = (data as unknown as Officer[]) || [];

    return (
        <div className="flex w-full flex-col items-center sm:px-10 space-y-10">
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Meet Our Leadership Team</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    Meet the dedicated individuals leading i-SUMAKSES towards
                    our vision of empowered Filipino youth in the digital age.
                </p>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-2 sm:gap-8">
                {activeOfficers.length > 0 ? (
                    activeOfficers.map((officer) => (
                        <OfficersCard
                            key={officer.id}
                            name={officer.name}
                            position={officer.position}
                            description={officer.description || ""}
                            imageSrc={officer.photo}
                        />
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-500 w-full">
                        <p>No officers to display yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}