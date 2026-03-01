
"use client";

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
    const src = imageSrc || fallbackSrc;

    return (
        <div className="w-70 rounded-2xl shadow-md overflow-hidden">
            <div className="w-full h-64 overflow-hidden">
                <img
                    src={src}
                    alt={name}
                    className="w-full h-full object-cover"
                        onError={(e) => {
                            // Prevent infinite loop if fallback also fails
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = fallbackSrc;
                        }}
                />
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900">{name}</h2>
                <p className="text-blue-600 font-medium text-md leading-tight">{position}</p>
                <p className="text-gray-600 mt-4 text-sm leading-tight">
                {description}
                </p>
            </div>
        </div>
    );
}