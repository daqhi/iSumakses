"use client";

import { Program } from "@repo/supabase/types";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MapPin, Users, Calendar, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MilestonesHero } from "../components/MilestonesHero";

// ─── useInView ────────────────────────────────────────────────────────────────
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

// ─── Modal ────────────────────────────────────────────────────────────────────
function MilestoneModal({ event, onClose }: { event: Program; onClose: () => void }) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = useState(false);

    const dateStr = event.start_date
        ? new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila" }).format(new Date(event.start_date))
        : "TBA";

    // Split description into paragraphs for proper rendering
    const paragraphs = (event.description || "").split(/\n+/).filter(Boolean);

    // Pull the first sentence as a lede/summary
    const firstSentenceEnd = paragraphs[0]?.search(/[.!?](?:\s|$)/);
    const lede = firstSentenceEnd > 0 ? paragraphs[0].slice(0, firstSentenceEnd + 1) : paragraphs[0];
    const bodyParagraphs = paragraphs[0] && firstSentenceEnd > 0
        ? [paragraphs[0].slice(firstSentenceEnd + 1).trim(), ...paragraphs.slice(1)].filter(Boolean)
        : paragraphs.slice(1);

    const handleScroll = () => {
        if (scrollRef.current) setScrolled(scrollRef.current.scrollTop > 60);
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (el) el.addEventListener("scroll", handleScroll, { passive: true });
        return () => el?.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal sheet */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
                className="relative w-full sm:max-w-2xl lg:max-w-3xl bg-white sm:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
                style={{ maxHeight: "92vh" }}
            >
                {/* ── CINEMATIC IMAGE HEADER ── */}
                <div className="relative w-full flex-shrink-0" style={{ height: "260px" }}>
                    <img
                        src={event.image || "/images/fallback-event.jpg"}
                        alt={event.title}
                        title={event.title}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Gradient overlay — heavy at bottom so title reads over it */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/10" />

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 p-2 bg-white/15 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-all cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {/* Title + meta overlaid on image bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                        {/* Category badge */}
                        <span className="inline-flex items-center gap-1.5 bg-color3 text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-[0.2em] mb-3 shadow-lg">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            {(event as any).category || "Milestone"}
                        </span>
                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                            {event.title}
                        </h2>
                    </div>
                </div>

                {/* ── META STRIP ── */}
                <div className="flex-shrink-0 flex flex-wrap items-center gap-x-6 gap-y-2 px-6 sm:px-8 py-4 border-b border-slate-100 bg-slate-50/60">
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <Calendar className="w-3.5 h-3.5 text-color3" />
                        {dateStr}
                    </span>
                    {event.location && (
                        <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <MapPin className="w-3.5 h-3.5 text-color3" />
                            {event.location}
                        </span>
                    )}
                    {event.participant_num != null && (
                        <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <Users className="w-3.5 h-3.5 text-color3" />
                            {event.participant_num.toLocaleString()}+ participants
                        </span>
                    )}
                </div>

                {/* ── SCROLLABLE BODY ── */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto overscroll-contain"
                    style={{ scrollbarWidth: "thin", scrollbarColor: "#e2e8f0 transparent" }}
                >
                    <div className="px-6 sm:px-8 lg:px-10 py-8 space-y-6 max-w-2xl">

                        {/* Lede — large pull-quote style first sentence */}
                        {lede && (
                            <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed border-l-4 border-color3 pl-4">
                                {lede}
                            </p>
                        )}

                        {/* Body paragraphs */}
                        {bodyParagraphs.map((para, i) => (
                            <p key={i} className="text-sm sm:text-base text-slate-600 leading-[1.85] tracking-[0.01em]">
                                {para}
                            </p>
                        ))}

                        {/* Registration CTA - Digital/Fintech Style */}
                        <div className="pt-6 pb-4">
                            {(() => {
                                const now = new Date().toISOString();
                                const isPast = event.status_override === 'past' || 
                                              (event.status_override !== 'upcoming' && (event.end_date || event.start_date) < now);

                                if (isPast) {
                                    return (
                                        <div className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black text-sm tracking-widest border-2 border-dashed border-slate-200 cursor-not-allowed">
                                            EVENT IS FINISHED
                                        </div>
                                    );
                                }

                                if (event.registration_link) {
                                    return (
                                        <a
                                            href={event.registration_link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 bg-color3 text-white rounded-2xl font-black text-sm tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-color3/20"
                                        >
                                            REGISTER FOR EVENT
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    );
                                }

                                return (
                                    <div className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black text-sm tracking-widest border-2 border-dashed border-slate-200 cursor-not-allowed">
                                        REGISTRATION COMING SOON
                                    </div>
                                );
                            })()}
                        </div>

                        {/* Bottom spacer */}
                        <div className="h-4" />
                    </div>
                </div>

                {/* Scroll fade hint — fades out once user scrolls */}
                <div
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent transition-opacity duration-300"
                    style={{ opacity: scrolled ? 0 : 1 }}
                />
            </motion.div>
        </div>
    );
}

// ─── MilestoneCard ────────────────────────────────────────────────────────────
interface MilestoneCardProps {
    event: Program;
    index: number;
    onClick: (e: Program) => void;
}

function MilestoneCard({ event, index, onClick }: MilestoneCardProps) {
    const { ref, visible } = useInView();
    const isLeft = index % 2 === 0;
    const monthStr = event.start_date ? new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "Asia/Manila" }).format(new Date(event.start_date)) : "";
    const dayStr = event.start_date ? new Intl.DateTimeFormat("en-US", { day: "numeric", timeZone: "Asia/Manila" }).format(new Date(event.start_date)) : "";
    const yearStr = event.start_date ? new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Manila" }).format(new Date(event.start_date)) : "";

    return (
        <div
            ref={ref}
            className={`relative flex flex-col lg:flex-row items-center lg:items-start gap-0 transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: `${(index % 4) * 80}ms` }}
        >
            <div className="hidden lg:flex lg:w-[calc(50%-2rem)] justify-end pr-8">
                {isLeft
                    ? <MilestoneCardContent event={event} monthStr={monthStr} dayStr={dayStr} yearStr={yearStr} align="right" onClick={() => onClick(event)} />
                    : <YearBadge yearStr={yearStr} />}
            </div>
            <div className="flex flex-col items-center z-10 flex-shrink-0 w-7 lg:w-16">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-color3 border-[3px] lg:border-4 border-white shadow-md flex items-center justify-center ring-2 ring-color3/20">
                    <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-white" />
                </div>
            </div>
            <div className="hidden lg:flex lg:w-[calc(50%-2rem)] justify-start pl-8">
                {!isLeft
                    ? <MilestoneCardContent event={event} monthStr={monthStr} dayStr={dayStr} yearStr={yearStr} align="left" onClick={() => onClick(event)} />
                    : <YearBadge yearStr={yearStr} />}
            </div>
            <div className="lg:hidden w-full pl-10 mt-4">
                <MilestoneCardContent event={event} monthStr={monthStr} dayStr={dayStr} yearStr={yearStr} align="left" onClick={() => onClick(event)} />
            </div>
        </div>
    );
}

function YearBadge({ yearStr }: { yearStr: string }) {
    return (
        <div className="flex items-center h-8">
            <span className="text-xs font-black text-slate-300 uppercase tracking-[0.2em]">{yearStr}</span>
        </div>
    );
}

function MilestoneCardContent({ event, monthStr, dayStr, yearStr, align, onClick }: {
    event: Program; monthStr: string; dayStr: string; yearStr: string; align: "left" | "right"; onClick: () => void;
}) {
    // Truncate description to ~120 chars for card preview
    const preview = event.description
        ? event.description.slice(0, 120).trimEnd() + (event.description.length > 120 ? "…" : "")
        : null;

    return (
        <div
            onClick={onClick}
            className={`group relative bg-white rounded-2xl lg:rounded-3xl border-2 border-dashed border-slate-100 hover:border-color3 shadow-sm hover:shadow-xl hover:shadow-slate-100/80 transition-all duration-500 overflow-hidden max-w-md w-full cursor-pointer ${align === "right" ? "lg:text-right" : ""}`}
        >
            <div className="relative h-44 lg:h-48 overflow-hidden bg-slate-100">
                <img 
                    src={event.image || "/images/fallback-event.jpg"} 
                    alt={event.title} 
                    title={`i-SUMAKSES Milestone: ${event.title}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {/* Date pill */}
                <div className={`absolute top-3 ${align === "right" ? "lg:left-3" : "left-3"} bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-sm text-center min-w-[52px]`}>
                    <span className="block text-xl font-black text-slate-900 leading-none">{dayStr}</span>
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">{monthStr}</span>
                    <span className="block text-[9px] font-semibold text-color3 uppercase tracking-wide">{yearStr}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-color3/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="p-5 lg:p-6">
                <div className={`flex ${align === "right" ? "lg:justify-end" : ""} mb-2`}>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-color3/10 text-color3 text-[10px] font-black uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-color3" />
                        Completed
                    </span>
                </div>
                <h3 className="text-base lg:text-lg font-black text-slate-900 group-hover:text-color3 transition-colors leading-tight mb-3">
                    {event.title}
                </h3>
                {/* Description preview */}
                {preview && (
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                        {preview}
                    </p>
                )}
                <div className={`flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${align === "right" ? "lg:justify-end" : ""}`}>
                    {event.location && (
                        <span className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-color3" /> {event.location}
                        </span>
                    )}
                    <span className="flex items-center gap-1.5 text-color3">
                        <ArrowRight className="w-3 h-3" /> Read More
                    </span>
                </div>
            </div>
        </div>
    );
}

function YearDivider({ year }: { year: string }) {
    return (
        <div className="relative flex items-center justify-center my-2 z-20">
            <div className="bg-slate-900 text-white px-5 py-1.5 rounded-full text-sm font-black tracking-widest shadow-lg">{year}</div>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-24 text-center px-6">
            <div className="w-16 h-16 rounded-full bg-color3/10 flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-color3" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Our story is just beginning</h3>
            <p className="text-slate-500 text-sm max-w-sm">No milestones to show yet. Check back after our upcoming programs!</p>
        </div>
    );
}

interface MilestoneTimelineProps {
    initialEvents: Program[];
    headerContent?: { title: string; subtitle: string };
    heroContent?: any;
    approachContent?: any;
}

export default function MilestoneTimeline({ 
    initialEvents, 
    headerContent,
    heroContent,
    approachContent
}: MilestoneTimelineProps) {
    const [events] = useState<Program[]>(initialEvents);
    const [selectedEvent, setSelectedEvent] = useState<Program | null>(null);

    const grouped: { year: string; items: { event: Program; globalIndex: number }[] }[] = [];
    let globalIndex = 0;
    let lastYear = "";
    for (const event of events) {
        const year = event.start_date
            ? new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Manila" }).format(new Date(event.start_date))
            : "Unknown";
        if (year !== lastYear) { grouped.push({ year, items: [] }); lastYear = year; }
        grouped[grouped.length - 1].items.push({ event, globalIndex });
        globalIndex++;
    }

    useEffect(() => {
        document.body.style.overflow = selectedEvent ? "hidden" : "unset";
        return () => { document.body.style.overflow = "unset"; };
    }, [selectedEvent]);

    return (
        <div className="min-h-screen bg-white">
            <MilestonesHero 
                count={events.length} 
                heroContent={heroContent} 
                approachContent={approachContent} 
            />

            {/* Journey header */}
            <div className="bg-slate-50 border-y border-slate-100 py-10 px-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="h-px w-8 bg-color3" />
                    <span className="text-color3 font-black tracking-[0.25em] text-[10px] uppercase">Our Journey</span>
                    <span className="h-px w-8 bg-color3" />
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
                    {headerContent?.title || "Every Program, A Milestone"}
                </h2>
                <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto leading-relaxed">
                    {headerContent?.subtitle || "From our first workshop to our most recent community engagement."}
                </p>
            </div>

            {/* Timeline */}
            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                {events.length === 0 ? <EmptyState /> : (
                    <div className="relative">
                        {/* MOBILE LINE - Increased width and opacity for Vercel visibility */}
                        <div className="absolute left-[13px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-color3/80 via-color3/30 to-transparent lg:hidden z-0" />
                        
                        {/* DESKTOP LINE - Increased width and opacity for Vercel visibility */}
                        <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-color3/80 via-color3/30 to-transparent z-0" />
                        
                        <div className="space-y-10 lg:space-y-14">
                            {grouped.map((group) => (
                                <div key={group.year}>
                                    <div className="relative mb-10"><YearDivider year={group.year} /></div>
                                    <div className="space-y-10 lg:space-y-14">
                                        {group.items.map(({ event, globalIndex: idx }) => (
                                            <MilestoneCard key={event.id} event={event} index={idx} onClick={setSelectedEvent} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* End marker */}
                        <div className="relative flex items-center justify-center mt-16">
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-10 h-10 rounded-full border-2 border-dashed border-color3/40 flex items-center justify-center">
                                    <div className="w-3 h-3 rounded-full bg-color3/30" />
                                </div>
                                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">The beginning</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedEvent && (
                    <MilestoneModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}