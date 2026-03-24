"use client";

import { Calendar, MapPin } from 'lucide-react';

export function PastEventCard({
    title,
    description,
    imageSrc,
    date,
    location,
}: {
    title: string;
    description: string;
    imageSrc?: string;
    date: string;
    location: string;
}) {
    const fallbackSrc = "/images/financial-literacy.jpg";
    const src = imageSrc && imageSrc.trim() !== '' ? imageSrc : fallbackSrc;

    return (
        <div className="w-full sm:w-[320px] md:w-[350px] min-w-[280px] rounded-lg sm:rounded-xl lg:rounded-2xl shadow-md overflow-hidden flex flex-col h-full bg-white transition-transform hover:scale-[1.02]">
            <div className="w-full h-30 sm:h-40 lg:h-50 overflow-hidden shrink-0">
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

            <div className="p-3 sm:p-6 flex flex-col flex-grow">
                <h2 className="font-bold text-md sm:text-xl leading-tight text-gray-900">{title}</h2>
                <p className="text-maingray text-xs sm:text-sm leading-relaxed pb-3 sm:pb-4 flex-grow break-words whitespace-pre-wrap">{description}</p>

                <div className="mt-auto text-maingray text-xs flex flex-col justify-end space-y-1 sm:space-y-2.5">
                    <div className="flex items-center">
                        <Calendar className="inline-block mr-2 h-4 w-4 text-color1" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin className="inline-block mr-2 h-4 w-4 text-color1" />
                        <span className="truncate">{location}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}