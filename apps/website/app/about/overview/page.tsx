import { createClient } from '@repo/supabase/server'
import { WhatIsSumaksesSection } from '../../components/WhatIsSumaksesSection'
import { PageSection } from '@repo/supabase/types'
import NextImage from 'next/image'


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
    const bodyA = content.body_a?.text ?? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    const bodyB = content.body_b?.text ?? 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.'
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
                    <div className="relative h-56 w-full sm:h-72 md:h-80 lg:h-[400px]">
                        <NextImage
                            src="/images/herobannerpic.jpg"
                            alt="About Us Image"
                            fill
                            className="rounded-2xl object-cover shadow-lg"
                        />
                    </div>

                    <WhatIsSumaksesSection bodyA={bodyA} bodyB={bodyB} />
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
