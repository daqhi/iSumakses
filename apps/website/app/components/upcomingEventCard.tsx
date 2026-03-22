"use client";

import { Calendar, Clock, MapPin } from 'lucide-react';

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
        <div className="w-full sm:w-[400px] md:w-[450px] min-w-[300px] rounded-2xl shadow-md overflow-hidden flex flex-col">
            <div className="w-full h-50 overflow-hidden shrink-0">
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

            <div className="p-6 flex-1">
                <div className="flex flex-row justify-between items-start mb-4">
                    <h2 className="font-bold text-xl leading-none w-2/3 pb-3">{title}</h2>
                    <p className="bg-color2 text-center font-semibold w-1/3 text-white px-2 py-1 rounded-full text-xs">
                        {registrationLink ? "Registration Open" : "Coming Soon"}
                    </p>
                </div>
                <p className="text-maingray text-sm leading-tight line-clamp-3">{description}</p>

                <div className="text-maingray text-xs py-4 space-y-2">
                    <div className="flex items-center">
                        <Calendar className="inline-block mr-2 h-5 w-5" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center">
                        <Clock className="inline-block mr-2 h-5 w-5" />
                        <span>{time}</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin className="inline-block mr-2 h-5 w-5" />
                        <span>{location}</span>
                    </div>
                </div>
            </div>
            <div className="px-6 pb-6 w-full mt-auto" >
                {registrationLink ? (
                    <a href={registrationLink} target="_blank" rel="noreferrer" className="block text-center w-full bg-color2 font-bold text-white py-3 rounded-xl hover:bg-color3 transition-colors duration-200">
                        Register Now
                    </a>
                ) : (
                    <button disabled className="w-full bg-gray-300 font-bold text-white py-3 rounded-xl cursor-not-allowed">
                        Registration Not Available
                    </button>
                )}
            </div>
        </div>
    );
}