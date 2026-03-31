import { OfficersCard } from "@/app/components/officersCard";
import { createClient } from "@repo/supabase/server";
import { Officer, Department } from "@repo/supabase/types"
import { Users, Sparkles } from "lucide-react";

export const metadata = {
    title: "Meet Our Sakses Collective",
    description: "Meet the dedicated individuals leading i-SUMAKSES towards our vision of empowered Filipino youth in the digital age.",
}

export const revalidate = 60; // Keep it fresh

export default async function Officers() {
    const supabase = await createClient();

    // Fetch published officers with department info
    // Fetch published officers and page data
    const [officersRes, pageRes] = await Promise.all([
        supabase
            .from('officers')
            .select('*, department:departments(*)')
            .eq('status', 'published')
            .order('sort_order', { referencedTable: 'departments', ascending: true })
            .order('hierarchy_tier', { ascending: true }),
        supabase
            .from('pages')
            .select('sections')
            .eq('slug', 'about/officers')
            .eq('status', 'published')
            .single()
    ]);

    const officers = (officersRes.data as unknown as Officer[]) || [];

    const getSection = (key: string, fallback: any) => {
        const section = pageRes.data?.sections?.find((s: any) => s.key === key);
        return section?.data || fallback;
    };

    const headerContent = getSection('header', {
        heading: "Meet The Sakses Collective",
        subheading: "Meet the dedicated individuals leading i-SUMAKSES towards our vision of empowered Filipino youth in the digital age."
    });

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
        <div className="flex w-full flex-col items-center selection:bg-color2/20 overflow-x-hidden pb-32">
            {/* Page Header - Unified Fintech-Chic Style */}
            <div className="flex flex-col items-center pt-12 pb-16 px-4 text-center max-w-4xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 border border-dashed border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <Users className="h-4 w-4 text-color2" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Our Leadership Team</span>
                </div>
                
                <h1 className="text-slate-900 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
                    {headerContent.heading}
                </h1>
                
                <p className="text-slate-500 font-medium text-lg sm:text-xl max-w-2xl leading-relaxed whitespace-pre-line">
                    {headerContent.subheading}
                </p>
            </div>

            {/* Department Sections */}
            <div className="flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-10 space-y-24">
                {sortedGroups.length > 0 ? (
                    sortedGroups.map(({ department, members }) => (
                        <div key={department.id} className="flex flex-col items-center w-full space-y-12">
                            {/* Department Header - Integrated UI */}
                            <div className="w-full flex justify-center items-end max-w-6xl mx-auto border-b border-dashed border-slate-200 pb-8">
                                <div className="space-y-1">
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">{department.name}</h2>
                                    <p className="text-[10px] text-center font-black text-color2 tracking-[0.3em] uppercase">Department</p>
                                </div>
                            </div>

                            {/* Officers Grid - Clean Flex Wrap */}
                            <div className="flex w-full flex-wrap justify-center gap-6 sm:gap-12">
                                {members.map((officer) => (
                                    <div key={officer.id} className="group transition-all duration-500 hover:-translate-y-2">
                                        <OfficersCard
                                            name={officer.name}
                                            position={officer.position}
                                            imageSrc={officer.photo}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200 shadow-sm w-full relative overflow-hidden group">
                         <div className="absolute -top-12 -right-12 w-48 h-48 bg-color2/5 rounded-full blur-3xl transition-all group-hover:bg-color2/10" />
                        <Users className="h-12 w-12 mx-auto mb-4 text-slate-200" />
                        <h3 className="text-xl font-bold text-slate-900">Structure Pending</h3>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto mt-2">Our leadership collective is currently being initialized. Please check back soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
}