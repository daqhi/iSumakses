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
        <div className="flex flex-row w-70 sm:w-90 h-20 sm:h-30 rounded-lg sm:rounded-2xl shadow-md overflow-hidden bg-white">
            <div className="relative w-30 h-auto overflow-hidden">
                <NextImage
                    src={src}
                    alt={name}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="p-2 gap-2 sm:p-6 flex flex-col justify-center w-2/3">
                <h2 className="text-lg sm:text-2xl font-semibold text-gray-900 leading-none sm:leading-tight">{name}</h2>
                <p className="text-sm text-blue-600 font-medium sm:text-md leading-none sm:leading-tight">{type}</p>
            </div>
        </div>
    );
}