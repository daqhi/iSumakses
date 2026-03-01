
"use client";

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
        <div className="flex flex-row w-90 h-30 rounded-2xl shadow-md overflow-hidden">
            <div className="w-30 h-auto overflow-hidden">
                <img
                    src={src}
                    alt={name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        if (e.currentTarget.src.endsWith("defaultphoto.jpg")) return;
                        e.currentTarget.src = fallbackSrc;
                    }}
                />
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900">{name}</h2>
                <p className="text-blue-600 font-medium text-md leading-tight">{type}</p>
            </div>
        </div>
    );
}