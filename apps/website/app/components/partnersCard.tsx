import NextImage from "next/image";

export function PartnersCard({
    name,
    type,
    imageSrc,
}: {
    name: string;
    type: string;
    imageSrc?: string;
}) {
    const fallbackSrc = "/images/defaultphoto.jpg";
    const src = imageSrc || fallbackSrc;

    return (
        <div className="group relative flex flex-row w-full max-w-[360px] h-24 sm:h-32 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-color1/10 border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1">
            <div className="relative w-24 sm:w-32 h-full overflow-hidden rounded-l-2xl bg-gray-50 flex-shrink-0">
                <NextImage
                    src={src}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
            </div>

            <div className="p-4 sm:p-6 flex flex-col justify-center flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-black text-gray-900 leading-tight truncate">
                    {name}
                </h2>
                <div className="mt-1 flex items-center gap-2">
                    <span className="h-1 w-4 rounded-full bg-color1" />
                    <p className="text-xs sm:text-sm text-color1 font-bold uppercase tracking-wider truncate">
                        {type}
                    </p>
                </div>
            </div>
            
            {/* Subtle corner accent */}
            <div className="absolute top-3 right-3 h-2 w-2 rounded-full bg-gray-200 group-hover:bg-color1 transition-colors duration-300" />
        </div>
    );
}