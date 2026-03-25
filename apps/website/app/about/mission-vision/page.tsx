import { createClient } from '@repo/supabase/server'
import EyeAnimation from "@/app/components/icon-animations/EyeAnimation"
import TargetAnimation from "@/app/components/icon-animations/TargetAnimation"
import HandshakeAnimation from '@/app/components/icon-animations/HandshakeAnimation'
import { PageSection } from '@repo/supabase/types'
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    const content = await getContent('about/mission-vision')
    return {
        title: "Mission & Vision | iSumakses",
        description: content.vision?.text || "Building a generation of digitally smart and financially empowered youth.",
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

export default async function MissionVision() {
    const content = await getContent('about/mission-vision')

    const visionText = content.vision?.text ?? 'A generation of digitally smart and financially empowered youth who are resilient, responsible, and ready to build a sustainable and secure digital future.'
    const missionText = content.mission?.text ?? 'To empower youth with the digital and financial literacy skills needed for safe, responsible, and informed participation in today\'s connected world.'
    const coreGoalsHeading = content.core_goals?.text ?? 'We achieve this by:'
    const missionAchieveItems: string[] = content.mission_achieve?.items ?? [
        'Promoting safe and responsible digital behavior',
        'Combating scams and misinformation',
        'Strengthening youth financial literacy',
        'Partnering with schools and cooperatives',
        'Ensuring equal access to digital and financial learning for all youth',
    ]

    return (
        <div className="flex w-full flex-col items-center py-10 sm:px-8 lg:px-20 space-y-5">
            <section className="flex w-full max-w-5xl flex-col sm:flex-row items-center gap-2 sm:gap-5 sm:gap-10 bg-green-100/80 px-4 sm:px-10 py-5 rounded-2xl">
                <div className="flex items-center justify-center w-30 h-30 sm:w-60 sm:h-60 flex-shrink-0">
                    <EyeAnimation />
                </div>
                <div className="flex w-full flex-1 flex-col items-center sm:items-start gap-2">
                    <h3 className="text-4xl font-semibold text-green-500 sm:pb-5">Our Vision</h3>
                    <p className="text-sm sm:text-lg text-center sm:text-left whitespace-pre-wrap">{visionText}</p>
                </div>
            </section>
            <section className="flex w-full max-w-5xl flex-col sm:flex-row items-center gap-2 sm:gap-5 sm:gap-10 bg-yellow-100/80 px-4 sm:px-10 py-5 rounded-2xl">
                <div className="flex items-center justify-center w-50 h-50 -my-5 sm:w-60 sm:h-60 flex-shrink-0">
                    <HandshakeAnimation />
                </div>
                <div className="flex w-full flex-1 flex-col items-center sm:items-start gap-2 sm:py-10">
                    <h3 className="text-4xl font-semibold text-yellow-500 sm:pb-5">Our Mission</h3>
                    <p className="text-sm sm:text-lg text-center sm:text-left whitespace-pre-wrap">{missionText}</p>
                </div>
            </section>
            <section className="flex w-full max-w-5xl flex-col sm:flex-row items-center gap-2 sm:gap-5 sm:gap-10 bg-blue-100/80 px-4 sm:px-10 py-5 rounded-2xl">
                <div className="flex items-center justify-center w-50 h-50 -my-5 sm:w-60 sm:h-60 flex-shrink-0">
                    <TargetAnimation />
                </div>
                <div className="flex w-full flex-1 flex-col items-center sm:items-start gap-2 sm:py-10">
                    <h3 className="text-4xl font-semibold text-blue-500 sm:pb-5">Our Core Goals</h3>
                    {/* <p className="font-bold text-blue-500">{coreGoalsHeading}</p> */}
                    <div className="list-disc pl-5 text-sm sm:text-lg">
                        {missionAchieveItems.map((item, i) => <li key={i}>{item}</li>)}
                    </div>
                </div>
            </section>
        </div>
    )
}