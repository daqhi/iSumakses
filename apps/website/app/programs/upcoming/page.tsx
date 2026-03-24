import { UpcomingEventCard } from "@/app/components/upcomingEventCard"

const events = [
    {
        title: "Financial Literacy Webinar",
        description: "Join us for an engaging webinar on financial literacy, where we will cover essential topics such as budgeting, saving, and investing. Our expert speakers will provide practical tips and insights to help you take control of your finances and achieve your financial goals.",
        date: "June 15, 2024",
        time: "2:00 PM - 4:00 PM",
        location: "Online",
        slots: 100,
        openSlots: true,
    },
    {
        title: "Digital Skills Workshop",
        description: "Enhance your digital skills with our hands-on workshop designed for beginners. Learn how to navigate the digital world, use essential software, and stay safe online. This workshop is perfect for those looking to improve their digital literacy and confidence.",
        date: "June 20, 2024",
        time: "10:00 AM - 12:00 PM",
        location: "Community Center, Main Hall",
        slots: 50,
        openSlots: true,
    },
    {
        title: "Entrepreneurship Bootcamp",
        description: "Kickstart your entrepreneurial journey with our intensive bootcamp. This program will cover everything from idea generation and business planning to marketing and funding strategies. Whether you're a budding entrepreneur or looking to take your business to the next level, this bootcamp is for you.",
        date: "June 25, 2024",
        time: "9:00 AM - 5:00 PM",
        location: "Innovation Hub, Room 101",
        slots: 30,
        openSlots: false,
    }
]

export default function Upcoming() {
    return ( 
        <div className="flex flex-col items-center sm:px-10 sm:py-10 space-y-2 sm:space-y-10">
            <div className="flex flex-col items-center py-5">
                <h1 className="text-2xl sm:text-4xl font-semibold text-color2 text-center leading-tight">Join our Upcoming Programs</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 w-3/4 mt-2 sm:mt-4 leading-tight ">
                    Register for our programs and start your journey to becoming
                    digitally smart and financially equipped.
                </p>
            </div>
            
            <div className="flex-1 sm:flex flex-wrap justify-center gap-8">
                {events.map((event) => (
                    <UpcomingEventCard
                        key={event.title}
                        title={event.title}
                        description={event.description}
                        date={event.date}
                        time={event.time}
                        location={event.location}
                        slots={event.slots}
                        openSlots={event.openSlots}
                    />
                ))}
            </div>
        </div>
    )
}