import { Check } from "lucide-react";


const opportunities = [
    {
        title: "Corporate Partnerships",
        description: "CSR programs, employee engagement, and sponsorships"
    },
    {
        title: "Educational Institutions",
        description: "School programs, student activities, and curriculum integration"
    },
    {
        title: "Nonprofit Organizations",
        description: "Collaborate on community projects and joint initiatives"
    }
]

const offers = [
    {
        title: "Brand Visibility",
        description: "Showcase your commitment to youth empowerment through co-branded materials and recognition on our platforms."
    },
    {
        title: "Networking Opportunities",
        description: "Connect with other like-minded organizations and expand your network within the youth development ecosystem."
    },
    {
        title: "Impactful Collaboration",
        description: "Work together on meaningful projects that create real change in the lives of Filipino youth."
    }
]



export default function PartnerWithUsPage() {
    return (
        <div>
           <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">Partner With i-SUMAKSES</h1>
                <p className="text-lg text-center text-maingray w-2/4 mt-4">
                    We're always looking for organizations that share our vision. 
                    Let's work together to create greater impact for Filipino youth.
                </p>
            </div>

            <div className="flex flew-col gap-10 px-40">
                <div className="border border-gray-300 p-5 rounded-xl bg-gray-100 w-2/4 mx-auto mt">
                    <h1 className="font-semibold pb-4">Partnership Opportunities</h1>
                    {opportunities.map((opportunity, index) => (
                        <div key={index}>
                            <div className="border-l-4 border-color1 px-3">
                                <h2 className="text-sm">{opportunity.title}</h2>
                                <p className="text-sm text-maingray mb-4">{opportunity.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="font-semibold">Member Benefits</h1>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {offers.map((offer, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <Check className="w-5 h-5 text-color2 flex-shrink-0" />
                                <span>{offer.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}