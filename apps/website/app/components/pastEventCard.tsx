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
    const src = imageSrc || fallbackSrc;

    return (
        <div className="w-full sm:w-[320px] md:w-[350px] min-w-[280px] rounded-2xl shadow-md overflow-hidden flex flex-col h-full">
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

            <div className="p-6 flex flex-col flex-grow">
                <h2 className="font-bold text-xl leading-none pb-3">{title}</h2>
                <p className="text-maingray text-sm leading-tight pb-4">{description}</p>

                <div className="mt-auto text-maingray text-xs flex flex-col justify-end space-y-2">
                    <div>
                        <Calendar className="inline-block mr-2 h-5 w-5" />
                        <span>{date}</span>
                    </div>
                    <div>
                        <MapPin className="inline-block mr-2 h-5 w-5" />
                        <span>{location}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}