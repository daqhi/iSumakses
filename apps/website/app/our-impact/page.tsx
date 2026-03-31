import { createStaticClient } from "@repo/supabase/static";
import { Program } from "@repo/supabase/types";
import MilestoneTimeline from "./MilestoneTimeline";
import { DEFAULT_OUR_IMPACT_CONTENT } from "../../lib/constants/default-content";

export const revalidate = 300; // 5 minutes

export default async function OurImpactPage() {
    const supabase = createStaticClient();
    const now = new Date().toISOString();
    
    // Parallel fetch for page content and programs
    const [pageResult, programsResult] = await Promise.all([
        supabase
            .from('pages')
            .select('sections')
            .eq('slug', 'our-impact')
            .eq('status', 'published')
            .single(),
        supabase
            .from("programs")
            .select("*")
            .eq("status", "published")
            .order("start_date", { ascending: false })
    ]);

    const pageData = pageResult.data;
    const { data, error } = programsResult;

    if (error) {
        console.error("Error fetching milestones:", error);
    }

    const pastEvents = (data as Program[] || []).filter((e) => {
        if (e.status_override === "past") return true;
        if (e.status_override === "upcoming") return false;
        return (e.end_date || e.start_date) < now;
    });

    // Helper to extract section data with a default fallback
    const getSection = (key: string, fallback: any) => {
        const section = pageData?.sections?.find((s: any) => s.key === key);
        return section?.data ? { ...fallback, ...section.data } : fallback;
    };

    const headerContent = getSection('header', DEFAULT_OUR_IMPACT_CONTENT.header);
    const heroContent = getSection('hero', DEFAULT_OUR_IMPACT_CONTENT.hero);
    const approachContent = getSection('approach', DEFAULT_OUR_IMPACT_CONTENT.approach);

    return (
        <MilestoneTimeline 
            initialEvents={pastEvents} 
            headerContent={headerContent}
            heroContent={heroContent}
            approachContent={approachContent}
        />
    );
}