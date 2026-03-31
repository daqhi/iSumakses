import { createClient } from '@repo/supabase/server'
import { WhatIsSumaksesSection } from '../../components/WhatIsSumaksesSection'
import Stats from '../../components/Stats'
import { PageSection } from '@repo/supabase/types'
import NextImage from 'next/image'
import { Metadata } from 'next'
import { CheckCircle2, Target, Users, BookOpen, Rocket, Award, ArrowUpRight, Sparkles, Shield, Zap } from 'lucide-react'
import EyeAnimation from "@/app/components/icon-animations/EyeAnimation"
import TargetAnimation from "@/app/components/icon-animations/TargetAnimation"
import HandshakeAnimation from '@/app/components/icon-animations/HandshakeAnimation'

export async function generateMetadata(): Promise<Metadata> {
    const content = await getContent('about/overview')
    return {
        title: "About Us",
        description: content.subheading?.text || "Transforming lives through digital literacy and financial education since 2025.",
    }
}


async function getContent(slug: string) {
    const supabase = await createClient()
    const { data } = await supabase.from('pages').select('sections').eq('slug', slug).eq('status', 'published').single()
    const sections: Record<string, { text?: string; items?: string[] }> = {}
    if (data?.sections) {
        const pageSections = data.sections as unknown as PageSection[]
        for (const s of pageSections) {
            sections[s.key] = s.data as { text?: string; items?: string[] }
        }
    }
    return sections
}

async function getMissionVisionContent() {
    const supabase = await createClient()
    const { data } = await supabase.from('pages').select('sections').eq('slug', 'about/mission-vision').eq('status', 'published').single()
    const sections: Record<string, { text?: string; items?: string[] }> = {}
    if (data?.sections) {
        const pageSections = data.sections as unknown as PageSection[]
        for (const s of pageSections) {
            sections[s.key] = s.data as { text?: string; items?: string[] }
        }
    }
    return sections
}

async function getStatsContent() {
    const supabase = await createClient()
    const { data } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'stats')
        .single()
    return data?.value || null
}

export default async function Overview() {
    const [content, mvContent, statsContent] = await Promise.all([
        getContent('about/overview'),
        getMissionVisionContent(),
        getStatsContent()
    ])

    const heading = content.heading?.text ?? 'About i-SUMAKSES'
    const subheading = content.subheading?.text ?? 'Transforming lives through digital literacy and financial education since 2025'
    const bodyText = content.body_a?.text ?? 'Nothing to see here...yet!'

    // Mission & Vision Content
    const visionText = mvContent.vision?.text ?? 'A generation of digitally smart and financially empowered youth who are resilient, responsible, and ready to build a sustainable and secure digital future.'
    const missionText = mvContent.mission?.text ?? 'To empower youth with the digital and financial literacy skills needed for safe, responsible, and informed participation in today\'s connected world.'
    const missionAchieveItems: string[] = mvContent.mission_achieve?.items ?? [
        'Promoting safe and responsible digital behavior',
        'Combating scams and misinformation',
        'Strengthening youth financial literacy',
        'Partnering with schools and cooperatives',
        'Ensuring equal access to digital and financial learning for all youth',
    ]

    return (
        <main className="w-full px-4 py-8 sm:px-6 lg:px-8 selection:bg-color2/20 overflow-x-hidden">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:gap-18">
                
                {/* Fintech-Chic Hero Section */}
                <section className="relative flex flex-col items-center justify-center text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 mb-2 border border-dashed border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-color2 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-color2"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Established 2025</span>
                    </div>
                    
                    <h1 className="text-slate-900 text-3xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight max-w-7xl whitespace-nowrap">
                        {heading.split(' ').slice(0, -1).join(' ')}{' '}
                        <span className="relative inline-block">
                            <span className="relative z-10 text-color2">{heading.split(' ').pop()}</span>
                        </span>
                    </h1>
                    
                    <p className="mt-2 max-w-2xl text-base text-slate-500 font-medium sm:text-lg md:text-xl leading-relaxed">
                        {subheading}
                    </p>
                </section>

                <section className="w-full animate-in fade-in duration-1000 delay-200">
                    <div className="grid grid-cols-1 lg:grid-cols-15 items-stretch rounded-[1rem] sm:rounded-[2rem] border border-dashed border-slate-200 bg-white shadow-sm overflow-hidden group/container transition-all hover:shadow-color2/5">
                        {/* Image Column */}
                        <div className="lg:col-span-7 relative overflow-hidden flex flex-col h-full border-b lg:border-b-0 lg:border-r border-dashed border-slate-200">
                            <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] overflow-hidden">
                                <img
                                    src="/images/about-us.jpg"
                                    alt="About Us Image"
                                    className="h-full w-full object-cover transition-transform duration-1000 group-hover/container:scale-105"
                                />
                            </div>
                            
                            <div className="bg-white border-t border-dashed border-slate-200">
                                <MiniStats />
                            </div>
                        </div>

                        {/* Description Column */}
                        <div className="lg:col-span-8 flex flex-col justify-center p-6 sm:p-8 lg:p-12 relative overflow-hidden group">
                            <div className="absolute -top-12 -right-12 w-48 h-48 bg-color2/5 rounded-full blur-3xl transition-all group-hover:bg-color2/10" />
                            <div className="relative z-10 w-full overflow-hidden text-sm sm:text-base">
                                <WhatIsSumaksesSection text={bodyText} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision Added Section */}
                <section className="flex w-full flex-col items-center">
                    <div className="w-full flex justify-between items-end mb-12 max-w-6xl px-4">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-color2 tracking-[0.3em] uppercase">Core DNA</p>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Our Purpose.</h2>
                        </div>
                        <div className="h-px flex-1 mx-8 bg-slate-100 border-dashed border-t border-slate-300 hidden md:block" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                        {/* Vision Card */}
                        <div className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-dashed border-slate-200 hover:border-color1 transition-all group relative flex flex-col">
                            <div className="h-16 sm:h-20 w-full flex items-center justify-center mb-4 sm:mb-6 transition-colors overflow-visible">
                                <div className="scale-90 sm:scale-110 group-hover:scale-110 sm:group-hover:scale-125 transition-transform duration-500">
                                    <EyeAnimation />
                                </div>
                            </div>
                            <div className="flex-1 space-y-2 text-center">
                                <h3 className="text-xl sm:text-2xl font-black tracking-widest text-slate-400 uppercase">Vision</h3>
                                <p className="text-slate-700 font-bold text-base sm:text-lg leading-tight group-hover:text-slate-900 transition-colors">
                                    {visionText}
                                </p>
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-dashed border-slate-200 hover:border-yellow-400 transition-all group relative flex flex-col">
                            <div className="h-16 sm:h-20 w-full flex items-center justify-center mb-4 sm:mb-6 transition-colors overflow-visible">
                                <div className="scale-90 sm:scale-110 group-hover:scale-110 sm:group-hover:scale-125 transition-transform duration-500">
                                    <HandshakeAnimation />
                                </div>
                            </div>
                            <div className="flex-1 space-y-2 text-center">
                                <h3 className="text-xl sm:text-2xl font-black tracking-widest text-slate-400 uppercase">Mission</h3>
                                <p className="text-slate-700 font-bold text-base sm:text-lg leading-tight group-hover:text-slate-900 transition-colors">
                                    {missionText}
                                </p>
                            </div>
                        </div>

                        {/* Core Goals Card */}
                        <div className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-dashed border-slate-200 hover:border-color2 transition-all group relative flex flex-col lg:col-span-1 md:col-span-2">
                            <div className="h-16 sm:h-20 w-full flex items-center justify-center mb-4 sm:mb-6 transition-colors overflow-visible">
                                <div className="scale-90 sm:scale-110 group-hover:scale-110 sm:group-hover:scale-125 transition-transform duration-500">
                                    <TargetAnimation />
                                </div>
                            </div>
                            <div className="flex-1 space-y-3 sm:space-y-4">
                                <h3 className="text-xl sm:text-2xl font-black tracking-widest text-slate-400 uppercase text-center">Strategic Pillars</h3>
                                <ul className="space-y-2 sm:space-y-3">
                                    {missionAchieveItems.slice(0, 4).map((item, i) => (
                                        <li key={i} className="flex items-start sm:items-center gap-3 group/item">
                                            <div className="h-1.5 w-1.5 rounded-full bg-slate-200 group-hover:bg-color2 transition-colors mt-1.5 sm:mt-0" />
                                            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-500 group-hover:text-slate-900 transition-colors">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}

async function MiniStats() {
    const statsContent = await getStatsContent()

    if (!statsContent) return null

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-0 bg-white">
            {/* Online Reach */}
            <div className="p-4 sm:p-6 bg-slate-50 relative group transition-colors hover:bg-color2/5">
                <p className="text-[8px] font-black uppercase tracking-widest text-color2 mb-1">Reach</p>
                <h4 className="text-xl sm:text-2xl font-black tracking-tighter text-slate-900">{(statsContent.online_reach / 1000).toFixed(0)}K+</h4>
                <p className="text-[7px] font-bold text-slate-500 uppercase leading-none mt-1">Awareness</p>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-slate-200 hidden sm:block md:hidden xl:block" />
            </div>

            {/* Youth */}
            <div className="p-4 sm:p-6 bg-slate-50 relative group transition-colors hover:bg-color2/5">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">Youth</p>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tighter">{statsContent.youth_empowered}+</h4>
                <p className="text-[7px] font-bold text-slate-500 uppercase leading-none mt-1">Empowered</p>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-slate-200 hidden sm:block md:hidden xl:block" />
            </div>

            {/* Schools */}
            <div className="p-4 sm:p-6 bg-white relative group transition-colors hover:bg-color2/5">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">Schools</p>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tighter">{statsContent.schools_reached}</h4>
                <p className="text-[7px] font-bold text-slate-500 uppercase leading-none mt-1">Partners</p>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-slate-200 hidden xl:block" />
            </div>

            {/* Programs */}
            <div className="p-4 sm:p-6 bg-white relative group transition-colors hover:bg-color2/5">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">Events</p>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tighter">{statsContent.programs_conducted}</h4>
                <p className="text-[7px] font-bold text-slate-500 uppercase leading-none mt-1">Conducted</p>
            </div>
        </div>
    )
}
