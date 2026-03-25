import React from 'react'
import { createClient } from '@repo/supabase/server'
import { redirect } from 'next/navigation'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import AnalyticsChart from './components/AnalyticsChart'
import PopularPages from './components/PopularPages'
import VisitorTraffic from './components/VisitorTraffic'
import RecentActivity from './components/RecentActivity'
import { 
    Users, 
    MousePointer2, 
    Clock, 
    Zap 
} from 'lucide-react'

const ICON_SIZE = 20

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
        redirect("/login");
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <Header 
                title={`Welcome back, ${user.email?.split('@')[0]}!`} 
                description="Here is what is happening on your website today." 
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard 
                    title="Total Visitors" 
                    value="42,890" 
                    change={12.5} 
                    label="vs last month"
                    icon={<Users size={ICON_SIZE} />}
                    color="blue"
                />
                <StatsCard 
                    title="Avg. CTR" 
                    value="2.4%" 
                    change={8.2} 
                    label="vs last month"
                    icon={<MousePointer2 size={ICON_SIZE} />}
                    color="purple"
                />
                <StatsCard 
                    title="Avg. Session" 
                    value="4m 32s" 
                    change={-2.4} 
                    label="vs last month"
                    icon={<Clock size={ICON_SIZE} />}
                    color="green"
                />
                <StatsCard 
                    title="Real-time" 
                    value="124" 
                    change={15.0} 
                    label="active now"
                    icon={<Zap size={ICON_SIZE} />}
                    color="orange"
                />
            </div>

            {/* Main Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <AnalyticsChart />
                </div>
                <div className="lg:col-span-1">
                    <VisitorTraffic />
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
                <PopularPages />
                <RecentActivity />
            </div>
        </div>
    )
}