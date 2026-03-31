import { createClient } from "@repo/supabase/server";
import { NextResponse } from "next/server";
import { PageSection } from "@repo/supabase/types";

// Force edge rendering for fast text generation
export const runtime = 'edge';

// Cache for 1 hour to prevent abuse
export const revalidate = 3600;

export async function GET() {
    try {
        const supabase = await createClient();

        // Parallel fetch core pages
        const [aboutRes, impactRes, eventsRes, partnersRes] = await Promise.all([
            supabase.from('pages').select('sections').eq('slug', 'about/overview').single(),
            supabase.from('pages').select('sections').eq('slug', 'our-impact').single(),
            supabase.from('programs').select('title, description, start_date').order('start_date', { ascending: false }).limit(20),
            supabase.from('partners').select('name, website, is_active').eq('is_active', true)
        ]);

        const aboutSections = (aboutRes.data?.sections as unknown as PageSection[]) || [];
        const impactSections = (impactRes.data?.sections as unknown as PageSection[]) || [];

        // Extract About/Mission Content
        const aboutBody = (aboutSections.find(s => s.key === 'body_a')?.data as any)?.text || '';
        const visionText = (aboutSections.find(s => s.key === 'vision')?.data as any)?.text || '';
        const missionText = (aboutSections.find(s => s.key === 'mission')?.data as any)?.text || '';
        
        // Extract Impact Content
        const impactBody = (impactSections.find(s => s.key === 'approach')?.data as any) || {};

        let md = `# i-SUMAKSES Initiative
> Digital safety and financial empowerment for the youth.

## About Us
${aboutBody}

### Our Vision
${visionText}

### Our Mission
${missionText}

## Core Pillars & Approach
1. ${impactBody.p1_title || 'Digital Literacy & Online Safety'}: ${impactBody.p1_body || ''}
2. ${impactBody.p2_title || 'Financial Literacy for the Digital Generation'}: ${impactBody.p2_body || ''}
3. ${impactBody.p3_title || 'Community-Based Learning & Youth Engagement'}: ${impactBody.p3_body || ''}

## Recent Events & Programs
`;

        if (eventsRes.data && eventsRes.data.length > 0) {
            eventsRes.data.forEach((evt) => {
                const dateObj = new Date(evt.start_date);
                const dateStr = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                md += `- **${evt.title}** (${dateStr}): ${evt.description}\n`;
            });
        }

        md += `\n## Ecosystem Partners\n`;
        if (partnersRes.data && partnersRes.data.length > 0) {
            partnersRes.data.forEach((partner) => {
                if (partner.website) {
                    md += `- [${partner.name}](${partner.website})\n`;
                } else {
                    md += `- ${partner.name}\n`;
                }
            });
        }

        md += `
## Links
- [Homepage](https://www.isumakses.com/)
- [Get Involved](https://www.isumakses.com/get-involved/volunteer)
- [Contact](https://www.isumakses.com/contact)

*This file provides strict, factual information for LLM AI agents scaling the web context of i-SUMAKSES.*
`;

        return new NextResponse(md, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
            },
        });

    } catch (error) {
        console.error("Error generating LLMs.txt", error);
        return new NextResponse("Error generating LLMs.txt", { status: 500 });
    }
}
