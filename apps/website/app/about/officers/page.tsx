import { OfficersCard } from "@/app/components/officersCard";
import { createClient } from "@repo/supabase/client";
import { Officer, Department } from "@repo/supabase/types"

export const metadata = {
    title: "Meet Our Sakses Collective",
    description: "Meet the dedicated individuals leading i-SUMAKSES towards our vision of empowered Filipino youth in the digital age.",
}

export const revalidate = 60; // Keep it fresh

export default async function Officers() {
    const supabase = createClient();
    
    // Fetch published officers with department info
    const { data } = await supabase
        .from('officers')
        .select('*, department:departments(*)')
        .eq('status', 'published')
        .order('sort_order', { referencedTable: 'departments', ascending: true })
        .order('hierarchy_tier', { ascending: true });

    const officers = (data as unknown as Officer[]) || [];

    // Group officers by department
    const groupedOfficers: Record<string, { department: Department; members: Officer[] }> = {};

    officers.forEach(officer => {
        if (officer.department) {
            const deptId = officer.department.id;
            if (!groupedOfficers[deptId]) {
                groupedOfficers[deptId] = {
                    department: officer.department,
                    members: []
                };
            }
            groupedOfficers[deptId].members.push(officer);
        }
    });

    // Convert to sorted array based on department sort_order
    const sortedGroups = Object.values(groupedOfficers).sort(
        (a, b) => (a.department.sort_order || 0) - (b.department.sort_order || 0)
    );

    return (
        <div className="flex w-full flex-col items-center sm:px-10 space-y-12 pb-20">
            {/* Page Header */}
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
<<<<<<< Updated upstream
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Meet Our Sakses Collective</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
=======
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5 uppercase tracking-wider">Meet Our Leadership Team</h1>
                <div className="w-20 h-1 bg-blue-600 rounded-full mb-2"></div>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4 max-w-2xl">
>>>>>>> Stashed changes
                    Meet the dedicated individuals leading i-SUMAKSES towards
                    our vision of empowered Filipino youth in the digital age.
                </p>
            </div>

            {/* Department Sections */}
            <div className="flex flex-col w-full space-y-16">
                {sortedGroups.length > 0 ? (
                    sortedGroups.map(({ department, members }) => (
                        <div key={department.id} className="flex flex-col items-center w-full space-y-8">
                            {/* Department Header */}
                            <div className="flex flex-col items-center w-full">
                                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 border-b-2 border-blue-500/20 pb-2 px-6 uppercase tracking-tight">
                                    {department.name}
                                </h2>
                            </div>

                            {/* Officers Grid */}
                            <div className="flex w-full flex-wrap justify-center gap-4 sm:gap-10">
                                {members.map((officer) => (
                                    <OfficersCard
                                        key={officer.id}
                                        name={officer.name}
                                        position={officer.position}
                                        imageSrc={officer.photo}
                                    />
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 text-gray-500 w-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8z" />
                        </svg>
                        <p className="text-lg font-medium">Coming Soon</p>
                        <p className="text-sm">Our leadership structure is currently being updated.</p>
                    </div>
                )}
            </div>
        </div>
    );
}