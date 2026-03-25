import NextImage from 'next/image';

export function OfficersCard({
    name,
    position,
    description,
    imageSrc,
}: {
    name: string;
    position: string;
    description: string;
    imageSrc?: string;
}) {
    const fallbackSrc = "/images/defaultphoto.jpg";
    const src = imageSrc && imageSrc.trim() !== '' ? imageSrc : fallbackSrc;

    return (
        <div className="group relative sm:w-70 w-35 sm:rounded-2xl rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden bg-white hover:-translate-y-1">
            <div className="relative w-full sm:h-64 h-34 overflow-hidden">
                <NextImage
                    src={src}
                    alt={name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="sm:p-6 p-3 transition-colors duration-300 group-hover:bg-gray-50/50">
                <h2 className="text-lg leading-none sm:leading-tight pb-1 sm:text-2xl font-semibold text-gray-900 group-hover:text-color1 transition-colors duration-300">{name}</h2>
                <p className="text-blue-600 font-medium text-sm sm:text-sm leading-none sm:leading-tight">{position}</p>
            </div>
        </div>
    );
}