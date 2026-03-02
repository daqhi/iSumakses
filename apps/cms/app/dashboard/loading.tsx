export default function DashboardLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <div className="relative w-10 h-10">
                    <div className="absolute inset-0 rounded-full border-[3px] border-gray-200" />
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-gray-800 animate-spin" />
                </div>
                <p className="text-sm text-gray-400 font-medium">Loading dashboard…</p>
            </div>
        </div>
    )
}
