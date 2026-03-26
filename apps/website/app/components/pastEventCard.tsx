import NextImage from 'next/image';
import { Calendar, MapPin, Users } from 'lucide-react';

export function PastEventCard({
    title,
    description,
    imageSrc,
    date,
    location,
    participant,
}: {
    title: string;
    description: string;
    imageSrc?: string;
    date: string;
    location: string;
    participant: string;
}) {
    const fallbackSrc = "/images/financial-literacy.jpg";
    const src = imageSrc && imageSrc.trim() !== '' ? imageSrc : fallbackSrc;

    return (
        <div className="w-full sm:w-[320px] md:w-[350px] min-w-[280px] rounded-2xl shadow-md overflow-hidden flex flex-col h-full bg-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:-translate-y-1 group">
            <div className="relative w-full h-50 overflow-hidden shrink-0">
                <NextImage
                    src={src}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    // className="object-cover transition-transform duration-500 group-hover:scale-110"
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
                    <div className="flex items-center">
                        <Users className="inline-block mr-2 h-4 w-4 text-color1" />
                        <span className="truncate">{participant}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}