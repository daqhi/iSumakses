import { PastEventCard } from "@/app/components/pastEventCard"

const pastEvents = [
    {
        title: "Financial Literacy Workshop",
        description: "A workshop to teach the basics of financial literacy, including budgeting, saving, and investing.",
        imageSrc: "/images/financial-literacy.jpg",
        date: "March 15, 2024",
        location: "Community Center, Main Street"

    },
    {
        title: "Career Development Seminar",
        description: "A seminar focused on career development, including resume building, interview skills, and networking.",
        imageSrc: "/images/career-development.jpg",
        date: "April 10, 2024",
        location: "City Library, Conference Room A"
    },
    {
        title: "Digital Skills Training",
        description: "A training session to improve digital skills, covering topics such as online safety, productivity tools, and social media management.",
        imageSrc: "/images/digital-skills.jpg",
        date: "May 5, 2024",
        location: "Tech Hub, Innovation Street"
    }
]


export default function Past() {
    return (
        <div className="flex flex-col items-center px-10 py-10 space-y-10">
            <div className="flex flex-col items-center py-5">
                <h1 className="text-4xl font-semibold text-color2 text-center">Previous Programs</h1>
                <p className="text-lg text-center text-gray-700 w-3/4 mt-4">
                    Check out our past programs and events that have helped our community become
                    digitally smart and financially equipped.
                </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
                {pastEvents.map((event) => (
                    <PastEventCard
                        key={event.title}
                        title={event.title}
                        description={event.description}
                        imageSrc={event.imageSrc}
                        date={event.date}
                        location={event.location}
                    />
                ))}
            </div>
        </div>
    )
}