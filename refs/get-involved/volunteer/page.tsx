

const opportunities = [
    {
        title: "Volunteer for events and programs",
        description: "Assist in organizing and facilitating workshops, webinars, and other events for our members."
    },
    {
        title: "Mentor fellow youth",
        description: "Share your knowledge and experience by mentoring other youth in your area of expertise."
    },
    {
        title: "Contribute to content creation",
        description: "Help create educational materials, blog posts, or social media content to support our mission."
    },
    {
        title: "Support outreach efforts",
        description: "Assist in spreading the word about i-SUMAKSES and recruiting new members and volunteers."
    },
    {
        title: "Provide administrative support",
        description: "Help with tasks such as data entry, email correspondence, and other organizational needs."
    }
]


export default function VolunteerPage() {
    return (
        <div>
           <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">Volunteer Opportunities</h1>
                <p className="text-lg text-maingray w-2/4 mt-4">
                    Make a difference by sharing your time, skills, and passion. 
                    Our volunteers are essential to delivering quality programs to youth across the Philippines.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-40">
                {opportunities.map((opportunity, index) => (
                    <div key={index} className="border border-gray-300 p-5 rounded-xl bg-gray-100">
                        <h1 className="text-lg font-semibold leading-none pb-2">{opportunity.title}</h1>
                        <p className="text-maingray text-sm pt-2">{opportunity.description}</p>
                    </div>
                ))}
            </div>

            <div className="flex flex-row gap-10 px-40 py-10">
                <form className="w-full border border-gray-300 p-5 rounded-xl bg-gray-100">
                        <h1 className="text-lg font-semibold text-center">Volunteer Application Form</h1>
                </form>
            </div>
        </div>
    )
}