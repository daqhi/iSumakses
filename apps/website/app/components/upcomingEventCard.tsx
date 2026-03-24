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
    const [isModalOpen, setIsModalOpen] = useState(false);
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

            <div className="p-4 sm:p-5 lg:p-6 flex-1 flex flex-col">
                <div className="flex flex-row gap-4 justify-between items-start mb-4">
                    <h2 className="w-2/3 text-balance font-bold text-lg leading-tight text-gray-900 sm:text-xl lg:text-2xl">{title}</h2>
                    <div className="w-1/3 shrink-0 flex justify-end">
                        <p className={`rounded-full px-2.5 py-1 text-center text-[9px] font-semibold uppercase leading-none tracking-wide text-white sm:px-3 sm:py-1.5 sm:text-[10px] md:text-xs ${registrationLink ? 'bg-color2' : 'bg-gray-400'}`}>
                            {registrationLink ? "Registration Open" : "Coming Soon"}
                        </p>
                    </div>
                </div>
                
                <p className="text-maingray pb-4 text-sm leading-relaxed sm:text-[15px] lg:text-base flex-grow break-words whitespace-pre-wrap">{description}</p>

                <div className="text-maingray mb-2 space-y-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs sm:text-sm lg:text-[15px]">
                    <div className="flex items-center">
                        <Calendar className="mr-3 h-4 w-4 shrink-0 text-color2 sm:h-[18px] sm:w-[18px]" />
                        <span className="font-medium text-gray-700">{date}</span>
                    </div>
                    <div className="flex items-center">
                        <Clock className="mr-3 h-4 w-4 shrink-0 text-color2 sm:h-[18px] sm:w-[18px]" />
                        <span className="font-medium text-gray-700">{time}</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin className="mr-3 h-4 w-4 shrink-0 text-color2 sm:h-[18px] sm:w-[18px]" />
                        <span className="font-medium text-gray-700 truncate">{location}</span>
                    </div>
                    <div className="flex items-center">
                        <Users className="mr-3 h-4 w-4 shrink-0 text-color2 sm:h-[18px] sm:w-[18px]" />
                        <span className="font-medium text-gray-700">Limited slots available</span>
                    </div>
                </div>
            </div>
            
            <div className="w-full shrink-0 px-4 pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
                {registrationLink ? (
                    <a href={registrationLink} target="_blank" rel="noreferrer" className="block w-full rounded-xl bg-color2 py-3 text-center text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-color3 hover:shadow-lg sm:py-3.5 sm:text-base">
                        Register Now
                    </a>
                ) : (
                    <button disabled className="w-full cursor-not-allowed rounded-xl bg-gray-200 py-3 text-sm font-bold text-gray-400 sm:py-3.5 sm:text-base">
                        Registration Not Available
                    </button>
                )}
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