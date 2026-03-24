<<<<<<< HEAD

export default function Overview() {
    return (
        <div className="flex flex-col items-center justify-center space-y-3 ">
            <section className='flex flex-col items-center px-10 py-5 w-screen justify-center text-center space-y-2 leading-none sm:leading-tight'>
                <h3 className="font-bold text-[30px] text-color2 sm:text-[55px]">About i-SUMAKSES</h3>
                <p className="text-gray-600 text-[12px] sm:text-[18px]">Transforming lives through digital literacy and financial education since 2025</p>
            </section>

            <section className='flex-1 sm:flex sm:gap-y-5 flex-row items-start sm:items-center px-10 space-y-5 sm:space-x-10 sm:px-20 text-lg w-full'>
                <img src='/images/herobannerpic.jpg' alt='About Us Image' className='w-auto rounded-2xl shadow-lg md:w-1/2 sm:w-1/2' />
                <div className="flex text-[12px] sm:text-[20px] flex-col space-y-5 leading-tight">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                        ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                        mollit anim id est laborum.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque
                        sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor.
                    </p>
                </div>
            </section>

            <section className='flex-1 flex-row space-y-3 w-full justify-between px-10 sm:flex sm:space-x-5 sm:px-20 sm:py-5 '>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Focus Areas</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Approach</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Impact</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        <li>Digital Literacy Education</li>
                        <li>Online Safety & Security</li>
                        <li>Financial Management</li>
                        <li>Youth Leadership</li>
                        <li>Community Development</li>
                    </ul>
                </div>
            </section>
        </div>
    )
}
=======
import { createClient } from '@repo/supabase/server'

async function getContent(slug: string) {
    const supabase = await createClient()
    const { data } = await supabase.from('pages').select('sections').eq('slug', slug).eq('status', 'published').single()
    const sections: Record<string, any> = {}
    if (data?.sections) {
        for (const s of data.sections as any[]) sections[s.key] = s.data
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
        <div className="flex flex-col items-center justify-center space-y-10">
            <section className='flex flex-col items-center px-10 w-screen justify-center text-center space-y-2 sm:space-y-5'>
                <h3 className="font-bold text-[30px] text-color2 sm:text-[55px]">{heading}</h3>
                <p className="text-gray-600 text-[12px] sm:text-[18px]">{subheading}</p>
            </section>

            <section className='flex-1 sm:flex sm:gap-y-5 flex-row items-start px-10 space-y-5 sm:space-x-10 sm:px-20 text-lg w-full'>
                <img src='/images/herobannerpic.jpg' alt='About Us Image' className='w-auto rounded-2xl shadow-lg' />
                <div className="flex text-[15px] sm:text-[20px] flex-col space-y-5">
                    <p>{bodyA}</p>
                    <p>{bodyB}</p>
                </div>
            </section>

            <section className='flex-1 flex-row space-y-3 w-full justify-between px-10 sm:flex sm:space-x-5 sm:px-20 sm:py-5'>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Focus Areas</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        {focusItems.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Approach</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        {approachItems.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div className="flex flex-col flex-1 py-4 sm:py-7 px-5 sm:px-10 border border-gray-300 space-y-3 sm:space-y-5 rounded-lg sm:rounded-2xl">
                    <p className="font-bold text-sm sm:text-lg">Our Impact</p>
                    <ul className='list-disc list-inside text-gray-500 text-sm sm:text-lg'>
                        {impactItems.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
            </section>
        </div>
    )
}
>>>>>>> main
