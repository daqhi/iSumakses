import { OfficersCard } from "../../../apps/website/app/components/officersCard";

const officers = [
    {
        name: "Jane Doe",
        position: "Executive Director",
        description: "Leading i-SUMAKSES with 2+ years in youth development",
        imageSrc: "/images/defaultphoto.jpg",
    },
    {
        name: "John Smith",
        position: "Program Manager",
        description: "Oversees digital literacy and finance programs",
        imageSrc: "/images/defaultphoto.jpg",
    },
    {
        name: "Emily Davis",
        position: "Community Outreach Coordinator",
        description: "Manages community engagement and partnerships",
        imageSrc: "/images/defaultphoto.jpg",
    },
    {
        name: "Michael Lee",
        position: "Education Specialist",
        description: "Designs curriculum for digital and financial literacy",
        imageSrc: "/images/defaultphoto.jpg",
    }
];

export default function Officers() {
    return (
        <div className="flex w-full flex-col items-center sm:px-10 py-10 space-y-10">
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center">Meet Our Sakses Collective</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    Meet the dedicated individuals leading i-SUMAKSES towards
                    our vision of empowered Filipino youth in the digital age.
                </p>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-2 sm:gap-8">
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