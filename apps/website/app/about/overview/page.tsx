import { createClient } from '@repo/supabase/server'
import { WhatIsSumaksesSection } from '../../components/WhatIsSumaksesSection'
import { PageSection } from '@repo/supabase/types'
import NextImage from 'next/image'
import { Metadata } from 'next'
import { CheckCircle2, Target, Users, BookOpen, Rocket, Award } from 'lucide-react'

export async function generateMetadata(): Promise<Metadata> {
    const content = await getContent('about/overview')
    return {
        title: "About Us | iSumakses",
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

export default async function Overview() {
    const content = await getContent('about/overview')

    const heading = content.heading?.text ?? 'About i-SUMAKSES'
    const subheading = content.subheading?.text ?? 'Transforming lives through digital literacy and financial education since 2025'
    const footnoteTitle = content.footnote_title?.text ?? 'Footnote Title'
    const footnote = content.footnote?.text ?? 'Footnote Text'
    const bodyText = content.body_a?.text ?? 'Nothing to see here...yet!'
    const approachItems: string[] = content.approach?.items ?? ['Community-first programs', 'Hands-on workshops', 'Industry partnerships', 'Inclusive learning', 'Peer mentorship']

    return (
        <main className="w-full px-4 py-2 sm:px-6 sm:py-5 lg:px-5">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 sm:gap-12 lg:gap-15">
                <section className="flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-top-10 duration-1000">
                    <h1 className="text-color2 text-4xl font-black leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl">
                        {heading}
                    </h1>
                    <p className="mt-2 max-w-3xl text-base text-gray-600 sm:text-lg md:text-xl leading-tight">
                        {subheading}
                    </p>
                </section>

                <section className="grid w-full grid-cols-1 items-stretch gap-8 md:gap-12 lg:grid-cols-2 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200 fill-mode-both">
                    <div className="relative group overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-color1/20">
                        <img
                            src="/images/fallback-event.jpg"
                            alt="About Us Image"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <p className="text-white font-medium text-lg">Building a smarter, digital generation.</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-center">
                        <WhatIsSumaksesSection text={bodyText} />
                    </div>
                </section>

                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-color1/5 to-color2/5 px-6 py-10 sm:px-12 sm:py-20 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
                    {/* Decorative elements */}
                    <img
                        src="/images/what-we-are-solving.png"
                        alt="Background Decorative"
                        className="absolute -bottom-1 -left-5 w-40 sm:w-48 opacity-20 pointer-events-none"
                    />
                    <div className="absolute -right-20 -top-20 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-color1/10 blur-[60px] sm:blur-[100px]" />
                    <div className="absolute -bottom-20 -right-20 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-color2/10 blur-[60px] sm:blur-[100px]" />
                    
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center">
                        <div className="lg:col-span-3 text-left">
                            <h2 className="text-color1 mb-4 sm:mb-6 text-2xl font-black tracking-tight sm:text-4xl md:text-5xl leading-tight">
                                {footnoteTitle}
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-700 sm:text-lg md:text-xl opacity-90">
                                {footnote}
                            </p>
                        </div>

                        <div className="lg:col-span-2">
                            <div className="flex flex-col gap-4 sm:gap-6 rounded-3xl bg-white p-6 sm:p-8 shadow-xl shadow-gray-200/50 border border-gray-100 lg:hover:-translate-y-2 transition-transform duration-500">
                                <div className="flex flex-col sm:flex items-center justify-center sm:items-center gap-3">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-color2/10 flex items-center justify-center text-color2">
                                        <Rocket className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </div>
                                    <p className="text-xl sm:text-2xl text-center sm:text-start leading-tight font-black text-gray-900">Our Approach</p>
                                </div>
                                <ul className="pl-2 sm:pl-4 space-y-2 sm:space-y-4">
                                    {approachItems.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-600">
                                            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-color1 mt-1 flex-shrink-0" />
                                            <span className="text-xs sm:text-base font-medium leading-snug">{item}</span>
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
