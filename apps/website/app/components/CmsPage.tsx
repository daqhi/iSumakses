import { createClient } from "@repo/supabase/server"
import { PageSection } from "@repo/supabase/types"

export const revalidate = 60; // Keep dynamic but fast

export default async function CmsPage({ slug, fallbackTitle }: { slug: string, fallbackTitle: string }) {
    const supabase = await createClient();
    const { data: page } = await supabase.from('pages').select('*').eq('slug', slug).eq('status', 'published').single();
    
    if (!page) {
       return (
           <div className="flex flex-col items-center px-10 py-10 space-y-10 min-h-[50vh] justify-center">
               <h1 className="text-4xl font-semibold text-color2 text-center">{fallbackTitle}</h1>
               <p className="text-lg text-center text-gray-700 mt-4">Content coming soon...</p>
           </div>
       );
    }

    const sections = (page.sections as unknown as PageSection[]) || [];
    const htmlContent = (sections.find(s => s.key === 'content')?.data as Record<string, string>)?.html || '';

    return (
        <div className="flex flex-col items-center px-6 sm:px-10 py-10 space-y-8 max-w-4xl mx-auto min-h-[60vh]">
            <h1 className="text-4xl font-semibold text-color2 text-center">{page.title}</h1>
            <div 
                className="w-full text-gray-700 mt-4 leading-relaxed [&>p]:mb-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mb-3 [&>h2]:mt-6 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-2 [&>h3]:mt-4 [&>ul]:list-disc [&>ul]:ml-6 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:ml-6 [&>ol]:mb-4"
                dangerouslySetInnerHTML={{ __html: htmlContent }} 
            />
        </div>
    )
}
