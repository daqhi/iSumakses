"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

function useInView(threshold = 0.15) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
            { threshold }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return { ref, visible };
}

const approaches = [
    {
        number: "01",
        title: "Digital Literacy & Online Safety",
        body: "We equip youth with the knowledge to recognize online threats, avoid scams, and practice responsible digital behavior.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Financial Literacy for the Digital Generation",
        body: "We promote smart money habits, including saving, budgeting, and responsible use of digital financial tools.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v2m0 8v2M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2.5.5 2.5 2c0 2.5-5 2.5-5 5 0 1.5 1 2 2.5 2s2.5-.5 3-1.5" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Community-Based Learning & Youth Engagement",
        body: "We bring practical learning directly to schools and communities through workshops, campaigns, and youth-led initiatives.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

export function MilestonesHero({ 
    count, 
    heroContent, 
    approachContent 
}: { 
    count: number;
    heroContent?: any;
    approachContent?: any;
}) {
    const { ref: topRef, visible: topVisible } = useInView(0.05);
    const { ref: bottomRef, visible: bottomVisible } = useInView(0.1);

    const hero = heroContent || {};
    const approach = approachContent || {};

    const approachPillars = [
        {
            number: "01",
            title: approach.p1_title || "Digital Literacy & Online Safety",
            body: approach.p1_body || "We equip youth with the knowledge to recognize online threats, avoid scams, and practice responsible digital behavior.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            ),
        },
        {
            number: "02",
            title: approach.p2_title || "Financial Literacy for the Digital Generation",
            body: approach.p2_body || "We promote smart money habits, including saving, budgeting, and responsible use of digital financial tools.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v2m0 8v2M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2.5.5 2.5 2c0 2.5-5 2.5-5 5 0 1.5 1 2 2.5 2s2.5-.5 3-1.5" />
                </svg>
            ),
        },
        {
            number: "03",
            title: approach.p3_title || "Community-Based Learning & Youth Engagement",
            body: approach.p3_body || "We bring practical learning directly to schools and communities through workshops, campaigns, and youth-led initiatives.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
        },
    ];

    return (
        <>
            {/* SECTION 1 — HERO */}
            <div className="relative min-h-[80vh] flex flex-col justify-center overflow-hidden px-4 pt-20 sm:px-8 lg:px-16 xl:px-20 lg:py-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src={hero.hero_bg || "/images/milestones-banner.png"}
                        alt={hero.hero_heading_white || "i-SUMAKSES Impact Hero"}
                        title={hero.hero_heading_white || "Youth empowerment and digital literacy initiatives"}
                        className="h-full w-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-[#00a4ff]/70" />
                    <div className="absolute inset-0 bg-[#00a4ff]/70 noise" />
                </div>

                <div ref={topRef} className="relative z-10 max-w-6xl mx-auto w-full py-16 sm:py-24">
                    <div className={`flex items-center gap-3 mb-8 transition-all duration-700 ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                        <span className="h-px w-8 bg-white/60" />
                        <span className="text-white/80 font-bold tracking-widest text-xs uppercase">
                            {hero.hero_label || "What We're Solving"}
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        <div className="lg:col-span-7">
                            <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-[70px] xl:leading-none font-black text-white leading-tight tracking-tight transition-all duration-1000 delay-100 ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                                {hero.hero_heading_white || "Youth are online. The dangers"} <br className="hidden sm:block" />
                                <span className="text-color4">
                                    {hero.hero_heading_accent || "are too."}
                                </span>
                            </h1>
                        </div>

                        <div className="lg:col-span-5 lg:pt-4">
                            <p className={`text-white text-base sm:text-lg leading-relaxed mb-6 transition-all duration-1000 delay-200 ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                                {hero.hero_description || "Today's youth are highly active in the digital space, yet many lack the awareness to navigate online risks and financial decisions safely."}
                            </p>

                            <div className={`flex items-start gap-3 mb-8 transition-all duration-1000 delay-300 ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-color4 flex-shrink-0" />
                                <p className="text-white font-bold text-base sm:text-lg leading-snug">
                                    {hero.hero_subline || "This is where i-SUMAKSES steps in."}
                                </p>
                            </div>

                            {count > 0 && (
                                <div className={`inline-flex items-center gap-4 bg-[#ffffff00] border-2 border-white/80 backdrop-blur-md rounded-xl px-6 py-3 transition-all duration-1000 delay-[400ms] ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                                    <span className="text-3xl font-black text-white leading-none">{count}</span>
                                    <span className="text-white/80 text-xs font-semibold leading-tight uppercase tracking-widest">
                                        Programs<br />Completed
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2 — OUR APPROACH */}
            <div className="relative bg-gray-50/50 border-y border-slate-100 overflow-hidden py-14 sm:py-20">
                <div ref={bottomRef} className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 transition-all duration-700 ${bottomVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm mb-4">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-color3 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-color3" />
                                </span>
                                <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                                    {approach.approach_label || "Our Approach"}
                                </span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1]">
                                {approach.approach_heading || "How We Create"} <span className="text-color3">{approach.approach_heading_accent || "Impact"}</span>
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {approachPillars.map((item, i) => (
                            <div
                                key={i}
                                className={`group relative bg-white rounded-xl lg:rounded-4xl p-5 lg:p-6 shadow-xl shadow-slate-100/50 border-4 border-maingray hover:border-color3 border-dashed hover:shadow-2xl hover:shadow-slate-200/60 hover:scale-[1.03] transition-all duration-500 overflow-hidden ${bottomVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                                style={{ transitionDelay: `${i * 100 + 100}ms`, transitionDuration: "700ms" }}
                            >
                                <div className="absolute -top-6 -right-6 text-9xl font-black text-slate-100/50 group-hover:text-color3/10 transition-colors duration-500 select-none pointer-events-none">
                                    {item.number}
                                </div>
                                <div className="relative z-10 w-10 h-10 rounded-xl bg-color3/10 group-hover:bg-color3 text-color3 group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                                    {item.icon}
                                </div>
                                <div className="relative z-10 mb-3">
                                    <span className="bg-color3 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                                        Pillar {item.number}
                                    </span>
                                </div>
                                <h3 className="relative z-10 text-xl lg:text-2xl font-black text-slate-900 mb-2 lg:mb-3 group-hover:text-color3 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="relative z-10 text-slate-600 text-base lg:text-lg leading-relaxed">
                                    {item.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}