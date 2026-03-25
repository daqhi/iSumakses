'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
    title: string
    value: string | number
    change: number
    label: string
    icon: React.ReactNode
    color: 'blue' | 'green' | 'purple' | 'orange'
}

import { usePostHog } from 'posthog-js/react'

export default function StatsCard({ title, value, change, label, icon, color }: StatsCardProps) {
    const isPositive = change >= 0
    const posthog = usePostHog()
    
    const handleClick = () => {
        posthog.capture('cms_stats_card_clicked', {
            card_title: title,
            card_value: value,
        })
    }

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        purple: 'bg-indigo-50 text-indigo-600',
        orange: 'bg-amber-50 text-amber-600'
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            onClick={handleClick}
            className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
            <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${colorClasses[color]}`}>
                    {icon}
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                    {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {Math.abs(change)}%
                </div>
            </div>
            
            <div>
                <h3 className="text-sm font-medium text-gray-400 capitalize">{title}</h3>
                <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-gray-900">{value}</span>
                    <span className="text-xs text-gray-500">{label}</span>
                </div>
            </div>
        </motion.div>
    )
}
