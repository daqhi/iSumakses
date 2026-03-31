
import { Handshake, MessageSquare, ChevronRight, Globe, ShieldCheck } from "lucide-react";
import { PartnersCard } from "@/app/components/partnersCard";
import { createClient } from "@repo/supabase/server";
import { Partner } from "@repo/supabase/types"

export const revalidate = 60; // Keep it fresh

export const metadata = {
    title: "Our Partners & Affiliations",
    description: "We collaborate with leading organizations like DICT, Huawei, and ITU to amplify our impact on Filipino youth digital literacy.",
}

export default async function Partners() {
    const supabase = await createClient();

    // Fetch published partners
    const [partnersRes, pageRes] = await Promise.all([
        supabase
            .from('partners')
            .select('*')
            .eq('status', 'published')
            .order('sort_order', { ascending: true }),
        supabase
            .from('pages')
            .select('sections')
            .eq('slug', 'about/partners')
            .eq('status', 'published')
            .single()
    ]);

    const activePartners = (partnersRes.data as unknown as Partner[]) || [];
    
    // Helper to safely extract CMS content
    const getSection = (key: string, fallback: any) => {
        const section = pageRes.data?.sections?.find((s: any) => s.key === key);
        return section?.data || fallback;
    };

    const headerContent = getSection('header', { 
        heading: "Our Partners & Affiliations", 
        subheading: "We collaborate with global leaders and local organizations to amplify our impact on Filipino youth digital literacy." 
    });

    const ctaContent = getSection('cta', {
        title: "Join the Ecosystem.",
        description: "Join our growing network of organizations dedicated to digital and financial empowerment. Let's explore how we can collaborate to create lasting community impact."
    });

    // Group partners by tier natively from the database schema
    const tier1Partners = activePartners.filter(p => p.tier === 1);
    const tier2Partners = activePartners.filter(p => p.tier === 2 || !p.tier);

    return (
        <div className="flex w-full flex-col items-center overflow-hidden">
            {/* Hero Section */}
            <div className="flex flex-col items-center pt-12 pb-8 px-4 text-center max-w-4xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 border border-dashed border-slate-200">
                    <Handshake className="h-4 w-4 text-color2" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Collaborative Ecosystem</span>
                </div>
                <h1 className="text-slate-900 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
                    {headerContent.heading}
                </h1>
                <p className="text-slate-500 font-medium text-lg max-w-2xl leading-relaxed">
                    {headerContent.subheading}
                </p>
            </div>

            {/* Partners Grid */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-12 space-y-24">
                {activePartners.length > 0 ? (
                    <>
                        {/* Tier 1 - Strategic Global Partners */}
                        {tier1Partners.length > 0 && (
                            <section className="space-y-10">
                                <div className="flex flex-col items-center gap-2">
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Strategic Global Alliances</h2>
                                    <div className="h-1 w-12 bg-color2 rounded-full" />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
                                    {tier1Partners.map((partner) => (
                                        <div key={partner.id} className="group relative bg-white rounded-[2rem] border border-dashed border-slate-200 p-8 flex flex-col items-center text-center transition-all duration-500 hover:border-color2 hover:shadow-xl hover:shadow-color2/5 hover:-translate-y-1">
                                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                <Handshake className="w-5 h-5 text-color2" />
                                            </div>
                                            <div className="relative h-30 w-full mb-6 flex items-center justify-center transition-all duration-700">
                                                <img 
                                                    src={partner.logo} 
                                                    alt={partner.name}
                                                    className="max-h-full max-w-[70%] object-contain group-hover:transform group-hover:scale-115 transition-transform duration-700"
                                                />
                                            </div>
                                            <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-color2 transition-colors">
                                                {partner.name}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Tier 2 - Industry & Local Partners */}
                        {tier2Partners.length > 0 && (
                            <section className="space-y-12">
                                <div className="flex flex-col items-center gap-2">
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight text-center">Industry & Local Contributors</h2>
                                    <div className="h-px w-24 bg-slate-200" />
                                </div>
                                <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
                                    {tier2Partners.map((partner) => (
                                        <div key={partner.id} className="group relative bg-slate-50/50 rounded-[2rem] border border-transparent hover:border-dashed hover:border-slate-300 p-6 flex flex-col items-center text-center transition-all duration-500 hover:bg-white hover:border-color2 hover:shadow-xl hover:shadow-color2/5 hover:-translate-y-1 w-[calc(50%-1.5rem)] sm:w-[calc(33.333%-1.5rem)] md:w-[calc(25%-1.5rem)] lg:w-[calc(20%-1.5rem)]">
                                            <div className="h-25 w-full mb-4 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-all duration-700">
                                                <img 
                                                    src={partner.logo} 
                                                    alt={partner.name}
                                                    className="max-h-full max-w-[70%] object-contain"
                                                />
                                            </div>
                                            <h4 className="text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-wider">
                                                {partner.name}
                                            </h4>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm w-full">
                        <p className="text-slate-400 font-medium">No partners to display yet.</p>
                    </div>
                )}
            </div>

            {/* Enhanced CTA Section */}
            <div className="w-full max-w-5xl mx-auto px-4 pb-20">
                <div className="rounded-[3rem] bg-white border border-dashed border-slate-200 p-8 sm:p-16 relative overflow-hidden group">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-color2/5 rounded-full blur-3xl animate-pulse" />
                    
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="h-16 w-16 bg-slate-50 flex items-center justify-center rounded-2xl border border-dashed border-slate-200 mb-8 transform group-hover:rotate-12 transition-transform duration-500">
                            <MessageSquare className="w-8 h-8 text-color2" />
                        </div>
                        
                        <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
                            {ctaContent.title}
                        </h3>
                        
                        <p className="text-slate-500 font-medium text-lg max-w-2xl mb-12 leading-relaxed whitespace-pre-line">
                            {ctaContent.description}
                        </p>
                        
                        <a
                            href="/contact"
                            className="inline-flex items-center px-10 py-5 bg-slate-900 hover:bg-color2 text-white font-black rounded-2xl transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-color2/20 active:scale-95 group/btn"
                        >
                            Become a Partner
                            <ChevronRight strokeWidth={3} className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}