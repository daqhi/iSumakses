import { createClient } from '@repo/supabase/server'
import { WhatIsSumaksesSection } from '../../components/WhatIsSumaksesSection'
import { PageSection } from '@repo/supabase/types'
import NextImage from 'next/image'
import { Metadata } from 'next'
import { CheckCircle2, Target, Users, BookOpen, Rocket, Award } from 'lucide-react'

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
                    <h1 className="text-color2 text-4xl font-black pt-4 leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl">
                        {heading}
                    </h1>
                    <p className="mt-2 max-w-3xl text-base text-gray-600 sm:text-lg md:text-xl leading-tight">
                        {subheading}
                    </p>
                </section>

                <section className="grid w-full grid-cols-1 items-stretch gap-8 md:gap-12 lg:grid-cols-2 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200 fill-mode-both">
                    <div className="relative group overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-color1/20">
                        <img
                            src="/images/about-us.png"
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


            </div>
        </main>
    )
}
