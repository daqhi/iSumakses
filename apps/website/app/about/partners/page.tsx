import { PartnersCard } from "@/app/components/partnersCard";

const partners = [
    {
        name: "Tech4Ed",
        type: "Government Agency",
        imageSrc: "/images/herobannerpic.jpg",
    },
    {
        name: "BPI Foundation",
        type: "Corporate Partner",
        imageSrc: "/images/bpi.jpg",
    },
    {
        name: "Gawad Kalinga",
        type: "Non-Profit Organization",
        imageSrc: "/images/gk.jpg",
    },
    {
        name: "Department of Education",
        type: "Government Agency",
        imageSrc: "/images/depEd.jpg",
    }
]

export default function Partners() {
    return (
        <div className="flex w-full flex-col items-center sm:px-10 space-y-10">
            <div className="flex flex-col items-center sm:py-5 gap-2 sm:gap-4">
                <h1 className="text-2xl px-5 sm:text-4xl font-semibold text-color2 text-center leading-tight pt-5">Our Partners and Affiliations</h1>
                <p className="text-sm sm:text-lg text-center text-gray-700 sm:w-3/4">
                    We collaborate with leading organizations to amplify our impact and reach more 
                    Filipino youth with digital and financial literacy education.
                </p>
            </div>
            <div className="border flex w-full flex-wrap justify-center gap-2 sm:gap-8">
                {partners.map((partner) => (
                    <PartnersCard
                        key={partner.name}
                        name={partner.name}
                        type={partner.type}
                        imageSrc={partner.imageSrc}
                    />
                ))}
            </div>


        </div>
    );
}