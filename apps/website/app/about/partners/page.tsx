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
        <div className="flex flex-col items-center px-10 py-10 space-y-10">
            <div className="flex flex-col items-center py-5">
                <h1 className="text-4xl font-semibold text-color2 text-center">Our Partners and Affiliations</h1>
                <p className="text-lg text-center text-gray-700 w-3/4 mt-4">
                    We collaborate with leading organizations to amplify our impact and reach more 
                    Filipino youth with digital and financial literacy education.
                </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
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