import { createClient } from '@repo/supabase/server'
import { WhatIsSumaksesSection } from '../../components/WhatIsSumaksesSection'
import { PageSection } from '@repo/supabase/types'
import NextImage from 'next/image'
import { Metadata } from 'next'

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
    const focusItems: string[] = content.focus_areas?.items ?? ['Digital Literacy Education', 'Online Safety & Security', 'Financial Management', 'Youth Leadership', 'Community Development']
    const approachItems: string[] = content.approach?.items ?? ['Community-first programs', 'Hands-on workshops', 'Industry partnerships', 'Inclusive learning', 'Peer mentorship']
    const impactItems: string[] = content.impact?.items ?? ['500+ youth reached', '20+ programs completed', '10+ partner organizations', '5 years of impact', 'Nationwide presence']

    return (
        <main className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 sm:gap-10 lg:gap-12">
                <section className="flex flex-col items-center justify-center text-center">
                    <h3 className="text-color2 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">{heading}</h3>
                    <p className="mt-2 max-w-4xl text-sm text-gray-600 sm:text-base md:text-lg">{subheading}</p>
                </section>

                <section className="grid w-full grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-2 lg:items-center">
                    <img
                        src="/images/herobannerpic.jpg"
                        alt="About Us Image"
                        className="h-56 w-full rounded-2xl object-cover sm:h-72 md:h-80 lg:h-full"
                    />

                    <WhatIsSumaksesSection text={bodyText} />
                </section>

                <section className="relative overflow-hidden rounded-3xl bg-color1/5 px-6 py-12 sm:px-12 sm:py-16">
                    <img
                        src="/images/what-we-are-solving.png"
                        alt="Background Decorative"
                        className="absolute bottom-0 left-0 w-32 opacity-100 sm:w-25 md:w-50 lg:w-60"
                    />
                    <div className="relative z-10 mx-auto max-w-4xl text-center">
                        <h2 className="text-color1 mb-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                            {footnoteTitle}
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-color1/30" />
                        <p className="text-sm leading-relaxed text-gray-700 sm:text-base md:text-lg lg:text-xl">
                            {footnote}
                        </p>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-color1/10 blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-color2/10 blur-3xl" />
                </section>


                <section className="grid w-full grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex h-full flex-col gap-3 rounded-xl border border-gray-300 px-4 py-4 sm:gap-4 sm:px-6 sm:py-6">
                        <p className="text-base font-bold sm:text-lg">Our Focus Areas</p>
                        <ul className="list-disc list-inside text-sm text-gray-600 sm:text-base lg:text-lg">
                            {focusItems.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="flex h-full flex-col gap-3 rounded-xl border border-gray-300 px-4 py-4 sm:gap-4 sm:px-6 sm:py-6">
                        <p className="text-base font-bold sm:text-lg">Our Approach</p>
                        <ul className="list-disc list-inside text-sm text-gray-600 sm:text-base lg:text-lg">
                            {approachItems.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="flex h-full flex-col gap-3 rounded-xl border border-gray-300 px-4 py-4 sm:gap-4 sm:px-6 sm:py-6 md:col-span-2 lg:col-span-1">
                        <p className="text-base font-bold sm:text-lg">Our Impact</p>
                        <ul className="list-disc list-inside text-sm text-gray-600 sm:text-base lg:text-lg">
                            {impactItems.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                </section>
            </div>
        </main>
    )
}
