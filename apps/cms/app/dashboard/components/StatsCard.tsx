'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface StatsCardProps {
    title: string
    value: string | number
    icon: React.ReactNode
    color: 'blue' | 'purple' | 'green' | 'orange'
}

export default function StatsCard({ title, value, icon, color }: StatsCardProps) {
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
            className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all h-full"
        >
            <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${colorClasses[color]}`}>
                    {icon}
                </div>
            </div>
            
            <div>
                <h3 className="text-sm font-medium text-gray-400 capitalize">{title}</h3>
                <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-gray-900">{value}</span>
                </div>
            </div>
        </motion.div>
    )
}
