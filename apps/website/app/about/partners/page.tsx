
import { Handshake, MessageSquare, ChevronRight } from "lucide-react";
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
    const { data } = await supabase
        .from('partners')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true });

    const activePartners = (data as unknown as Partner[]) || [];

    return (
        <div className="flex w-full flex-col items-center  overflow-hidden">
            {/* Hero Section */}
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Our Partners and Affiliations</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    We collaborate with leading organizations to amplify our impact on Filipino youth digital literacy.
                </p>
            </div>

            {/* Partners Grid */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-16 md:py-24">
                {activePartners.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {activePartners.map((partner) => (
                            <div key={partner.id} className="group flex flex-col">
                                <PartnersCard
                                    name={partner.name}
                                    type={partner.description || "Partner"}
                                    imageSrc={partner.logo}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm w-full">
                        <p className="text-slate-400 font-medium">No partners to display yet.</p>
                    </div>
                )}
            </div>

            {/* Enhanced CTA Section */}
            <div className="w-full max-w-5xl mx-auto px-4 pb-20">
                <div className="rounded-3xl bg-gradient-to-br from-color1/5 to-color2/5 px-6 py-10 sm:px-12 sm:py-20 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-color1/20 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-color4/10 rounded-full blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />

                    <div className="relative z-10 flex flex-col items-center">
                        <MessageSquare className="w-10 h-10 text-color1 mb-6" />
                        <h3 className="text-2xl md:text-3xl font-black text-color1 mb-4">
                            Interested in partnering with us?
                        </h3>
                        <p className="text-slate-400 md:text-lg max-w-2xl mb-10">
                            Join our growing ecosystem of organizations dedicated to digital literacy. Let&apos;s explore how we can collaborate to create lasting community impact.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center px-8 py-4 bg-color1 hover:bg-green-700 text-white font-bold rounded-2xl transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/20 active:scale-95"
                        >
                            Contact Us
                            <ChevronRight strokeWidth={2.5} className="w-5 h-5 ml-2" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}