import { UpcomingEventCard } from "@/app/components/upcomingEventCard"
import { createClient } from "@repo/supabase/client"
import { Program } from "@repo/supabase/types"

// Note: Using client side fetching because we need dynamic rendering or revalidation
// A server component approach is also fine, using the client export from @repo/supabase/client works for simplistic Next.js server components if env vars are public
// However, typically you'd use @repo/supabase/server. For now, since @repo/supabase/client is available and often works in Server Components if it doesn't use hooks, it's ok.
// Alternatively, we just use a Server Component.

export const metadata = {
    title: "Upcoming Programs | iSumakses",
    description: "Register for our upcoming programs and start your journey to becoming digitally smart and financially equipped.",
};

export const revalidate = 60; // Keep it fresh

export default async function Upcoming() {
    const supabase = createClient();
    
    // Fetch published upcoming programs
    // We determine upcoming by end_date >= now OR status_override == 'upcoming'
    const now = new Date().toISOString();
    
    const { data: events } = await supabase
        .from('programs')
        .select('*')
        .eq('status', 'published')
        .order('start_date', { ascending: true })

    // Filter manually to handle complex OR logic safely
    const upcomingEvents = (events as unknown as Program[] || []).filter((e) => {
        if (e.status_override === 'upcoming') return true;
        if (e.status_override === 'past') return false;
        
        // If no end_date, use start_date for comparison
        const statusDate = e.end_date || e.start_date;
        return statusDate >= now;
    });

    return ( 
        <div className="flex flex-col items-center sm:px-10 sm:py-10 ">
            <div className="flex flex-col items-center pb-5 lg:pb-10 gap-3">
                <h1 className="text-2xl sm:text-4xl font-semibold text-color2 text-center leading-tight">Join our Upcoming Programs</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 w-3/4 leading-tight ">
                    Register for our programs and start your journey to becoming
                    digitally smart and financially equipped.
                </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
                {upcomingEvents.length > 0 ? (
                    upcomingEvents.map((event) => {
                        const startDate = new Date(event.start_date);
                        
                        const dateFormatter = new Intl.DateTimeFormat('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric',
                            timeZone: 'Asia/Manila'
                        });
                        const timeFormatter = new Intl.DateTimeFormat('en-US', { 
                            hour: 'numeric', 
                            minute: '2-digit',
                            timeZone: 'Asia/Manila'
                        });

                        const dateStr = dateFormatter.format(startDate);
                        let timeStr = timeFormatter.format(startDate);

                        if (event.end_date) {
                            const endDate = new Date(event.end_date);
                            timeStr += ` - ${timeFormatter.format(endDate)}`;
                        }
                        
                        return (
                            <UpcomingEventCard
                                key={event.id}
                                title={event.title}
                                description={event.description}
                                imageSrc={event.image}
                                date={dateStr}
                                time={timeStr}
                                location={event.location || 'Online'}
                                registrationLink={event.registration_link}
                            />
                        )
                    })
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        <p>Stay tuned! Exploring new programs to bring to you soon.</p>
                    </div>
                )}
            </div>
        </div>
    )
}