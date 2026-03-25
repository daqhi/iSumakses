import { PastEventCard } from "@/app/components/pastEventCard"
import { createClient } from "@repo/supabase/client"
import { Program } from "@repo/supabase/types"

export const metadata = {
    title: "Previous Programs | iSumakses",
    description: "Explore our past events and programs that have empowered youth to be digitally and financially savvy.",
};

export const revalidate = 60; // Keep it fresh

export default async function Past() {
    const supabase = createClient();
    
    // Fetch published past programs
    const now = new Date().toISOString();
    
    // We determine past by end_date < now OR status_override == 'past'
    const { data: events } = await supabase
        .from('programs')
        .select('*')
        .eq('status', 'published')
        .order('start_date', { ascending: false }) // Newest past events first

    // Filter manually 
    const pastEvents = (events as unknown as Program[] || []).filter((e) => {
        if (e.status_override === 'past') return true;
        if (e.status_override === 'upcoming') return false;
        
        // If no end_date, use start_date for comparison
        const statusDate = e.end_date || e.start_date;
        return statusDate < now;
    });

    return (
        <div className="flex flex-col items-center sm:px-10 sm:py-10 ">
            <div className="flex flex-col items-center pb-5 lg:pb-10 gap-3">
                <h1 className="text-2xl sm:text-4xl font-semibold text-color2 text-center leading-tight">See our Previous Programs</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 w-3/4 leading-tight ">
                    Check out our past programs and events that have helped our community become
                    digitally smart and financially equipped.
                </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
                {pastEvents.length > 0 ? (
                    pastEvents.map((event) => {
                        const startDate = new Date(event.start_date);
                        const dateFormatter = new Intl.DateTimeFormat('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric',
                            timeZone: 'Asia/Manila'
                        });
                        const dateStr = dateFormatter.format(startDate);
                        
                        return (
                            <PastEventCard
                                key={event.id}
                                title={event.title}
                                description={event.description}
                                imageSrc={event.image}
                                date={dateStr}
                                location={event.location || 'Online'}
                                participant={event.participant_num !== null ? `${event.participant_num} participants` : 'Participant number not specified'}
                            />
                        )
                    })
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        <p>No past programs to display yet.</p>
                    </div>
                )}
            </div>
        </div>
    )
}