"use client";

import { Calendar, Clock, MapPin, Users } from 'lucide-react';

export function UpcomingEventCard({
    title,
    description,
    imageSrc,
    date,
    time,
    location,
    slots,
    openSlots,
}: {
    title: string;
    description: string;
    imageSrc?: string;
    date: string;
    time: string;
    location: string;
    slots: number;
    openSlots: boolean;
}) {
    const fallbackSrc = "/images/financial-literacy.jpg";
    const src = imageSrc || fallbackSrc;

    return (
        <div className="w-2/5 rounded-2xl shadow-md overflow-hidden">
            <div className="w-full h-50 overflow-hidden">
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

            <div className="p-6">
                <div className="flex flex-row justify-between items-start mb-4">
                    <h2 className="font-bold text-xl leading-none w-2/3 pb-3">{title}</h2>
                    <p className="bg-color2 text-center font-semibold w-1/3 text-white px-2 py-1 rounded-full text-xs">{openSlots ? "Registration Open" : "Registration Closed"}</p>
                </div>
                <p className="text-maingray text-sm leading-tight">{description}</p>

                <div className="text-maingray text-xs p-4 space-y-2">
                    <div className="">
                        <Calendar className="inline-block mr-2 h-5 w-5" />
                        <span>{date}</span>
                    </div>
                    <div>
                        <Clock className="inline-block mr-2 h-5 w-5" />
                        <span>{time}</span>
                    </div>
                    <div>
                        <MapPin className="inline-block mr-2 h-5 w-5" />
                        <span>{location}</span>
                    </div>
                    <div className="">
                        <Users className="inline-block mr-2 h-5 w-5" />
                        <span>{slots} slots available</span>
                    </div>
                </div>
            </div>
            <div className="px-6 pb-6 w-full" >
                <button className="w-full bg-color2 font-bold text-white py-3 rounded-xl hover:bg-color3 transition-colors duration-200">
                    Register Now
                </button>
            </div>
        </div>
    );
}