import React from 'react'
import { createClient } from '@repo/supabase/server'
import { redirect } from 'next/navigation'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import AnalyticsChart from './components/AnalyticsChart'
import PopularPages from './components/PopularPages'
import VisitorTraffic from './components/VisitorTraffic'
import CountryTraffic from './components/CountryTraffic'
import {
    Users,
    MousePointer2,
    Clock,
    Zap
} from 'lucide-react'

const ICON_SIZE = 20

import { fetchDashboardData } from './actions'

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { overview, pages, devices, countries, chart, error } = await fetchDashboardData()

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = Math.floor(seconds % 60)
        return `${mins}m ${secs}s`
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <Header
                title={`Welcome back, ${user.email?.split('@')[0]}!`}
                description={error ? `Error: ${error}` : "Here is what is happening on your website today."}
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Visitors"
                    value={overview?.visitors || "0"}
                    icon={<Users size={ICON_SIZE} />}
                    color="blue"
                />
                <StatsCard
                    title="Page Views"
                    value={overview?.views || "0"}
                    icon={<MousePointer2 size={ICON_SIZE} />}
                    color="purple"
                />
                <StatsCard
                    title="Avg. Session"
                    value={overview ? formatDuration(overview.session_duration) : "0s"}
                    icon={<Clock size={ICON_SIZE} />}
                    color="green"
                />
                <StatsCard
                    title="Bounce Rate"
                    value={overview ? `${Math.round(overview.bounce_rate * 100)}%` : "0%"}
                    icon={<Zap size={ICON_SIZE} />}
                    color="orange"
                />
            </div>

            {/* Main Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <AnalyticsChart data={chart} />

                </div>
                <div className="lg:col-span-1">
                    <VisitorTraffic data={devices} />
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
                <PopularPages data={pages} />
                <CountryTraffic data={countries} />
            </div>
        </div>
    )
}