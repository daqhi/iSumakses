export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-[3px] border-gray-200" />
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-gray-800 animate-spin" />
                </div>
                <p className="text-sm text-gray-500 font-medium tracking-wide">Loading…</p>
            </div>
        </div>
    )
}
