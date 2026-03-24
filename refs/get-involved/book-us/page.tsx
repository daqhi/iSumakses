
const workshops = [
    { title: "Basic to advanced digital skills training"},
    { title: "Career guidance and mentorship sessions"},
    { title: "Entrepreneurship and financial literacy workshops"},
    { title: "Mental health and well-being programs"},
    { title: "Leadership and personal development seminars"},
]

export default function BookUsPage() {
    return (
        <div>
            <div className="flex flex-col items-center py-10">
                <h1 className="text-4xl font-semibold text-color2 text-center">Book Our Programs</h1>
                <p className="text-lg text-center text-maingray w-2/4 mt-4">
                    Invite i-SUMAKSES to conduct programs at your school, organization, or community. 
                    We customize our workshops to meet your specific needs.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-40">
                <div className="border border-gray-300 rounded-xl p-5">
                    <h1 className="text-lg font-semibold mb-4">Digital Literacy Workshops</h1>
                    {workshops.map((workshop, index) => (
                        <div key={index} className="py-1 px-5 text-maingray">
                            <li className="text-sm">{workshop.title}</li>
                        </div>
                    ))}
                </div>
                <div className="border border-gray-300 rounded-xl p-5">
                    <h1 className="text-lg font-semibold mb-4">Digital Literacy Workshops</h1>
                    {workshops.map((workshop, index) => (
                        <div key={index} className="py-1 px-5 text-maingray">
                            <li className="text-sm">{workshop.title}</li>
                        </div>
                    ))}
                </div>
                <div className="border border-gray-300 rounded-xl p-5">
                    <h1 className="text-lg font-semibold mb-4">Digital Literacy Workshops</h1>
                    {workshops.map((workshop, index) => (
                        <div key={index} className="py-1 px-5 text-maingray">
                            <li className="text-sm">{workshop.title}</li>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}