import { Facebook, Instagram, Mail, MapPin, Phone, MessageSquare, Send, Sparkles, ArrowUpRight } from "lucide-react";
import { createClient } from "@repo/supabase/server";
import { FAQ } from "@repo/supabase/types";

export const revalidate = 60;

export default async function ContactPage() {
    const supabase = await createClient();

    const [faqsRes, settingsRes] = await Promise.all([
        supabase.from("faqs").select("*").eq("status", "published").order("sort_order", { ascending: true }),
        supabase.from("site_settings").select("*")
    ]);

    const activeFaqs = (faqsRes.data as unknown as FAQ[]) || [];

    const settings = (settingsRes.data || []).reduce((acc: Record<string, unknown>, row: { key: string; value: unknown }) => {
        acc[row.key] = row.value;
        return acc;
    }, {} as Record<string, unknown>);

    const contactInfo = (settings.contact as Record<string, string>) || {};
    const socials = (settings.socials as Record<string, string>) || {};

    return (
        <main className="min-h-screen bg-white selection:bg-color2/20 overflow-x-hidden">
            {/* Fintech-Chic Hero: Mobile Banking Onboarding Vibe */}
            <div className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 bg-color2">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-color2/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                
                <div className="relative z-10 mx-auto max-w-7xl px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="w-full lg:w-3/5 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 mb-8 border border-dashed border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-color2 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-color2"></span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Active Support</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.9]">
                                Connect <br />
                            </h1>
                            <div className="w-110 -rotate-2 font-black text-8xl bg-white -mt-4 mb-8">Digitally.
                            </div>
                            <p className="max-w-xl text-lg md:text-xl text-white font-medium leading-relaxed">
                                Experience the intersection of technology and community. We're building the future of digital literacy, one conversation at a time.
                            </p>
                        </div>

                        {/* Interactive "App Card" */}
                        <div className="w-full lg:w-2/5 flex justify-center lg:justify-end animate-in fade-in zoom-in duration-1000 delay-300">
                            <div className="relative w-full max-w-[340px] aspect-[9/18] bg-slate-900 rounded-[3rem] p-4 border-[8px] border-slate-800 overflow-hidden group">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
                                <div className="h-full w-full rounded-[2.5rem] bg-slate-950 p-6 flex flex-col pt-12">
                                    <div className="flex justify-between items-center mb-8">
                                        <div className="h-10 w-10 rounded-full bg-color2/20 flex items-center justify-center border border-dashed border-color2/40">
                                            <Sparkles className="h-5 w-5 text-color2" />
                                        </div>
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 rounded-full bg-white/20" />
                                            <div className="w-2 h-2 rounded-full bg-white/20" />
                                            <div className="w-2 h-2 rounded-full bg-white" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-2">Engage Now</h3>
                                    <p className="text-xs text-slate-400 font-medium italic">Empowering Iligan City since 2024</p>
                                    <img src="/branding/logo.png" className="hover:transform-scale-105 transition all ease-in-out duration-2000" />
                                    
                                    <div className="space-y-3 mt-auto mb-6">
                                        <div className="h-12 w-full bg-white/5 rounded-2xl flex items-center px-4 border border-dashed border-white/20 group-hover:border-color2/50 transition-colors">
                                            <Mail className="h-4 w-4 text-color2 mr-3" />
                                            <div className="h-2 w-24 bg-white/10 rounded-full" />
                                        </div>
                                        <div className="h-12 w-full bg-white/5 rounded-2xl flex items-center px-4 border border-dashed border-white/20 group-hover:border-colir2/50 transition-colors">
                                            <Phone className="h-4 w-4 text-color2 mr-3" />
                                            <div className="h-2 w-32 bg-white/10 rounded-full" />
                                        </div>
                                    </div>
                                    
                                    <button className="w-full py-4 bg-color2 text-white rounded-2xl font-black text-sm hover:scale-[0.98] transition-transform">
                                        JOIN MOVEMENT
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-12 md:py-24">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    
                    {/* Interaction Grid: High-Engagement Layout */}
                    <div className="lg:col-span-8 order-2 lg:order-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Contact Cluster */}
                            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <a href={`mailto:${contactInfo.email || "hello@isumakses.org"}`} className="p-8 rounded-[2rem] bg-white border border-dashed border-slate-200 hover:border-color2 transition-all group">
                                    <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-color2 group-hover:text-white transition-colors border border-dashed border-slate-200 group-hover:border-transparent">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                                    <p className="font-bold text-slate-900 line-clamp-1 text-sm">{contactInfo.email || "hello@isumakses.org"}</p>
                                </a>

                                <a href={`tel:${contactInfo.phone?.replace(/[^0-9+]/g, "")}`} className="p-8 rounded-[2rem] bg-white border border-dashed border-slate-200 hover:border-color2 transition-all group">
                                    <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-color2 group-hover:text-white transition-colors border border-dashed border-slate-200 group-hover:border-transparent">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Call</p>
                                    <p className="font-bold text-slate-900 text-sm">{contactInfo.phone || "+63 900 000"}</p>
                                </a>

                                <div className="p-8 rounded-[2rem] bg-white border border-dashed border-slate-200 hover:border-color2 transition-all group">
                                    <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-color2 group-hover:text-white transition-colors border border-dashed border-slate-200 group-hover:border-transparent">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Visit</p>
                                    <p className="font-bold text-slate-900 text-sm">{contactInfo.address || "Iligan City"}</p>
                                </div>
                            </div>

                            {/* FAQ Section: IG Carousel Style */}
                            <div className="md:col-span-2 space-y-6 mt-8">
                                <div className="flex items-end justify-between px-2">
                                    <div>
                                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Need Help?</h2>
                                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">Frequently asked</p>
                                    </div>
                                    <a href="#faqs" className="text-xs font-bold text-color2 border-b-2 border-dashed border-color2/40 pb-0.5 hover:border-color2 transition-all">ALL TOPICS</a>
                                </div>

                                <div className="flex gap-4 pb-6 -mx-6 px-6 no-scrollbar snap-x">
                                    {activeFaqs.map((faq, idx) => (
                                        <div key={idx} className="min-w-[280px] md:min-w-[320px] p-8 rounded-[2.5rem] bg-slate-900 text-white snap-start relative group hover:scale-[1.02] transition-transform border border-dashed border-white/10">
                                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                                <MessageSquare className="h-12 w-12" />
                                            </div>
                                            <h4 className="text-lg font-black leading-tight mb-4 pr-10">{faq.question}</h4>
                                            <p className="text-sm text-slate-400 font-medium leading-relaxed mb-6">{faq.answer}</p>
                                            <div className="mt-auto flex items-center gap-2 text-[10px] font-black text-color2 tracking-widest">
                                                LEARN MORE <ArrowUpRight className="h-3 w-3" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Side Sidebar: Social & CTA */}
                    <div className="lg:col-span-4 order-1 lg:order-2 space-y-6">
                        {/* Social Profile Card */}
                        <div className="p-8 pb-10 rounded-[2.5rem] bg-white border border-dashed border-slate-200 sticky top-24">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-16 w-16 rounded-2xl overflow-hidden">
                                    <img src="/branding/logo.png" alt="iSUMAKSES" className="h-full w-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-900">i-SUMAKSES</h3>
                                    <p className="text-xs text-slate-400 font-bold tracking-wider">@isumakses</p>
                                </div>
                            </div>

                            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
                                Digital safety and financial empowerment for the youth. Join our growing community online.
                            </p>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-[#1877F2]/10 hover:text-[#1877F2] transition-all font-black text-[10px] tracking-widest border border-dashed border-slate-200 hover:border-transparent">
                                    <Facebook className="h-5 w-5" />
                                    FACEBOOK
                                </a>
                                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-[#E4405F]/10 hover:text-[#E4405F] transition-all font-black text-[10px] tracking-widest border border-dashed border-slate-200 hover:border-transparent">
                                    <Instagram className="h-5 w-5" />
                                    INSTAGRAM
                                </a>
                                <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-[#25F4EE]/10 hover:text-[#25F4EE] transition-all font-black text-[10px] tracking-widest border border-dashed border-slate-200 hover:border-transparent">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                                        <path d="M12.525.02c1.31 0 2.591.21 3.793.591.134.041.259.103.37.181.163.111.303.243.414.391.247.327.426.705.525 1.111.01.041.018.083.025.124.168.966.602 1.841 1.238 2.541.637.7 1.464 1.218 2.381 1.492.115.034.234.059.355.074.122.015.244.022.368.022v4.275c-.131-.001-.261-.003-.393-.006-.113-.002-.227-.006-.341-.01-.986-.035-1.928-.291-2.785-.733-.85-.436-1.597-1.053-2.181-1.802v7.031c0 1.026-.201 2.003-.564 2.893-.362.89-.887 1.676-1.545 2.333-.658.658-1.444 1.183-2.333 1.545-.89.363-1.867.564-2.893.564-1.026 0-2.003-.201-2.893-.564-.89-.362-1.676-.887-2.333-1.545-.658-.658-1.183-1.444-1.545-2.333-.363-.89-.564-1.867-.564-2.893 0-1.026.201-2.046.564-2.936.362-.89.887-1.676 1.545-2.333.658-.658-1.444-1.183 2.333-1.545.89-.363 1.884-.564 2.91-.564.129 0 .257.003.385.008.127.005.253.012.38.023v4.4c-.126-.01-.253-.016-.381-.016-.18 0-.357.012-.531.036-.174.024-.343.064-.505.118-.323.109-.619.274-.878.487-.258.212-.477.471-.645.761-.168.29-.286.611-.349.954-.063.344-.094.704-.094 1.076 0 .372.031.732.094 1.076.063.343.181.664.349.954.168.29.387.549.645.761.259.213.555.378.878.487.323.109.664.182 1.022.217.357.035.727.052 1.104.052.376 0 .746-.017 1.104-.052.358-.035.699-.108 1.022-.217.323-.109.619-.274.878-.487.258-.212.477-.471.645-.761.168-.29.286-.611.349-.954.063-.344.094-.704.094-1.076V0h4.23z" />
                                    </svg>
                                    TIKTOK
                                </a>
                            </div>

                            {/* Promotional Banner Inside Sidebar */}
                            <div className="mt-8 relative h-48 rounded-[2rem] overflow-hidden group border border-dashed border-slate-200">
                                <img src="/images/community.jpg" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Join us" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6">
                                    <p className="text-[8px] font-black text-color2 tracking-[0.2em] mb-1">PARTNERSHIP</p>
                                    <h4 className="text-white font-black leading-tight text-lg mb-3">Build the future with us.</h4>
                                    <a href="/get-involved/partner-with-us" className="inline-flex items-center gap-2 text-white font-black text-[10px] tracking-widest hover:translate-x-1 transition-transform">
                                        SEND PROPOSAL <ArrowUpRight className="h-3 w-3" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-dashed border-slate-200 bg-white py-12">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase mb-4">Want to hear from us?</p>
                    <a href="mailto:hello@isumakses.org" className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 hover:text-color2 transition-colors">
                        Say hello @isumakses.org
                    </a>
                </div>
            </div>
        </main>
    );
}
