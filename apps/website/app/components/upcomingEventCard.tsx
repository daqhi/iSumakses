"use client";

import { Calendar, Clock, MapPin, Users } from 'lucide-react';

export function UpcomingEventCard({
    title,
    description,
    imageSrc,
    date,
    time,
    location,
    registrationLink,
}: {
    title: string;
    description: string;
    imageSrc?: string;
    date: string;
    time: string;
    location: string;
    registrationLink?: string;
}) {
    const fallbackSrc = "/images/financial-literacy.jpg";
    const src = imageSrc && imageSrc.trim() !== '' ? imageSrc : fallbackSrc;

    return (
        <div className="w-full sm:w-[400px] md:w-[450px] min-w-[300px] rounded-2xl shadow-md overflow-hidden flex flex-col bg-white">
            <div className="w-full h-50 overflow-hidden shrink-0 relative">
                <img
                    src={src}
                    alt={title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        if (e.currentTarget.src.endsWith("financial-literacy.jpg")) return;
                        e.currentTarget.src = fallbackSrc;
                    }}
                />
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-row gap-4 justify-between items-start mb-4">
                    <h2 className="font-bold text-xl leading-tight w-2/3 text-gray-900">{title}</h2>
                    <div className="w-1/3 shrink-0 flex justify-end">
                        <p className={`text-center font-semibold text-white px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wide leading-none ${registrationLink ? 'bg-color2' : 'bg-gray-400'}`}>
                            {registrationLink ? "Registration Open" : "Coming Soon"}
                        </p>
                    </div>
                </div>
                
                <p className="text-maingray text-sm leading-relaxed pb-4 flex-grow break-words whitespace-pre-wrap">{description}</p>

                <div className="bg-gray-50 rounded-xl p-4 text-maingray text-xs space-y-3 border border-gray-100 mb-2">
                    <div className="flex items-center">
                        <Calendar className="mr-3 h-4 w-4 text-color2 shrink-0" />
                        <span className="font-medium text-gray-700">{date}</span>
                    </div>
                    <div className="flex items-center">
                        <Clock className="mr-3 h-4 w-4 text-color2 shrink-0" />
                        <span className="font-medium text-gray-700">{time}</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin className="mr-3 h-4 w-4 text-color2 shrink-0" />
                        <span className="font-medium text-gray-700 truncate">{location}</span>
                    </div>
                    <div className="flex items-center">
                        <Users className="mr-3 h-4 w-4 text-color2 shrink-0" />
                        <span className="font-medium text-gray-700">Limited slots available</span>
                    </div>
                </div>
            </div>
            
            <div className="px-6 pb-6 w-full shrink-0">
                {registrationLink ? (
                    <a href={registrationLink} target="_blank" rel="noreferrer" className="block text-center w-full bg-color2 font-bold text-white py-3.5 rounded-xl hover:bg-color3 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5">
                        Register Now
                    </a>
                ) : (
                    <button disabled className="w-full bg-gray-200 font-bold text-gray-400 py-3.5 rounded-xl cursor-not-allowed">
                        Registration Not Available
                    </button>
                )}
            </div>
        </div>
    );
}