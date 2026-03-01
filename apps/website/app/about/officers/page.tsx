import { OfficersCard } from "@/app/components/officersCard";

const officers = [
    {
        name: "Jane Doe",
        position: "Executive Director",
        description: "Leading i-SUMAKSES with 2+ years in youth development",
        imageSrc: "/images/jane.jpg",
    },
    {
        name: "John Smith",
        position: "Program Manager",
        description: "Oversees digital literacy and finance programs",
        imageSrc: "",
    },
    {
        name: "Emily Davis",
        position: "Community Outreach Coordinator",
        description: "Manages community engagement and partnerships",
        imageSrc: "/images/emily.jpg",
    },
    {
        name: "Michael Lee",
        position: "Education Specialist",
        description: "Designs curriculum for digital and financial literacy",
        imageSrc: "/images/michael.jpg",
    }
];

export default function Officers() {
    return (
        <div className="flex flex-col items-center px-10 py-10 space-y-10">
            <div className="flex flex-col items-center py-5">
                <h1 className="text-4xl font-semibold text-color2 text-center">Meet Our Leadership Team</h1>
                <p className="text-lg text-center text-gray-700 w-3/4 mt-4">
                    Meet the dedicated individuals leading i-SUMAKSES towards
                    our vision of empowered Filipino youth in the digital age.
                </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
                {officers.map((officer) => (
                    <OfficersCard
                        key={officer.name}
                        name={officer.name}
                        position={officer.position}
                        description={officer.description}
                        imageSrc={officer.imageSrc}
                    />
                ))}
            </div>
        </div>
    );
}