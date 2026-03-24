"use client";

import { useState } from 'react';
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
    const [isModalOpen, setIsModalOpen] = useState(false);
    const fallbackSrc = "/images/financial-literacy.jpg";
    const src = imageSrc || fallbackSrc;

    return (
        <div className="w-full sm:w-2/5 sm:rounded-2xl shadow-md overflow-hidden">
            <div className="w-full sm:h-50 overflow-hidden">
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

            <div className="p-3 sm:p-6">
                <div className="flex flex-row justify-between items-start sm:mb-4">
                    <h2 className="font-bold text-md sm:text-xl leading-none w-3/5 sm:w-2/3 pb-3">{title}</h2>
                    <p className="bg-color2 text-center font-semibold w-2/5 sm:w-1/3 text-white px-2 py-1 rounded-full text-[10px] sm:text-xs">{openSlots ? "Registration Open" : "Registration Closed"}</p>
                </div>
                <p className="text-maingray text-xs sm:text-sm leading-tight">{description}</p>

                <div className="flex flex-row sm:h-full text-maingray text-xs py-4 sm:p-4 sm:space-y-2 gap-2">
                    <div className="flex flex-col h-full w-1/4 items-center gap-2 bg-blue-100/50 rounded-lg p-2">
                        <Calendar className="inline-block mr-2 h-5 w-5" />
                        <span className="text-center leading-none">{date}</span>
                    </div>
                    <div className="flex flex-col h-full w-1/4 items-center gap-2 bg-blue-100/50 rounded-lg p-2">
                        <Clock className="inline-block mr-2 h-5 w-5" />
                        <span className="text-center leading-none">{time}</span>
                    </div>
                    <div className="flex flex-col h-full w-1/4 items-center gap-2 bg-blue-100/50 rounded-lg p-2">
                        <MapPin className="inline-block mr-2 h-5 w-5" />
                        <span className="text-center leading-none">{location}</span>
                    </div>
                    <div className="flex flex-col h-full w-1/4 items-center gap-2 bg-blue-100/50 rounded-lg p-2">
                        <Users className="inline-block mr-2 h-5 w-5" />
                        <span className="text-center leading-none">{slots} slots available</span>
                    </div>
                </div>
            </div>
            <div className="px-6 pb-6 w-full" >
                <button
                    className="w-full bg-color2 font-bold text-white py-3 rounded-xl hover:bg-color3 transition-colors duration-200"
                    onClick={() => setIsModalOpen(true)}
                >
                    Register Now
                </button>
            </div>

            {isModalOpen && registrationModal()}
        </div>
    );
}


function registrationModal(){
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <h1>MODAL IS OPENED</h1>
        </div>
    )
}