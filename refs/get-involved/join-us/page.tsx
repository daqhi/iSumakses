

import { Check, Dot } from "lucide-react";

const benefits = [
    {title: "Free access to all workshops and webinars"},
    {title: "Priority registration for bootcamps and events"},
    {title: "Access to online learning resources"},
    {title: "Networking opportunities with peers nationwide"},
    {title: "Certificate of membership"},
    {title: "Mentorship from industry professionals"}
]

const requirements = [
    {title: "Filipino youth aged 15-30"},
    {title: "Passion for learning and self-improvement"},
    {title: "Commitment to attending programs and events"},
    {title: "Willingness to engage with the community"},
    {title: "Access to a device with internet connection"}
]

export default function JoinUsPage() {
    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">Become a Member</h1>
                <p className="text-lg text-center text-gray-700 w-3/4 mt-4">
                    Membership is free and open to all Filipino youth aged 15-30. 
                    Join us to access exclusive programs, resources, and a supportive community.
                </p>
            </div>

            <div className="flex flex-row gap-10 px-20">
                <div className="w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="text-lg font-semibold">Member Benefits</h1>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <Check className="w-5 h-5 text-color2 flex-shrink-0" />
                                <span>{benefit.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="w-1/2 border border-gray-300 p-5 rounded-xl bg-gray-100">
                    <h1 className="text-lg font-semibold">Membership Requirements</h1>
                    <ul className="space-y-3 text-gray-700 mt-4 text-sm">
                        {requirements.map((requirements, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <Dot className="w-5 h-5 text-color2 flex-shrink-0" />
                                <span>{requirements.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex flex-row gap-10 px-20 py-10">
                <form className="w-full border border-gray-300 p-5 rounded-xl bg-gray-100">
                        <h1 className="text-lg font-semibold text-center">Membership Application Form</h1>
                </form>
            </div>
        </div>
    )
}