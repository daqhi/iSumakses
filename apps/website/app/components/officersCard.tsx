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
        <div className="sm:w-70 w-35 sm:rounded-2xl rounded-xl shadow-md overflow-hidden bg-white">
            <div className="relative w-full sm:h-64 h-34 overflow-hidden">
                <NextImage
                    src={src}
                    alt={name}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="sm:p-6 p-3">
                <h2 className="text-lg leading-none sm:leading-tight pb-1 sm:text-2xl font-semibold text-gray-900">{name}</h2>
                <p className="text-blue-600 font-medium text-sm sm:text-sm leading-none sm:leading-tight">{position}</p>
                <p className="text-gray-600 mt-2 sm:mt-4 text-xs sm:text-sm leading-none sm:leading-tight">
                    {description}
                </p>
            </div>
        </div>
    );
}