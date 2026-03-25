'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'

interface CountryTrafficProps {
    data?: {
        breakdown_value: string;
        visitors: number;
    }[]
}

const mockCountries = [
    { breakdown_value: 'US', visitors: 1240 },
    { breakdown_value: 'GB', visitors: 820 },
    { breakdown_value: 'DE', visitors: 540 },
    { breakdown_value: 'FR', visitors: 320 },
    { breakdown_value: 'CA', visitors: 210 },
]

export default function CountryTraffic({ data }: CountryTrafficProps) {
    const displayData = data && data.length > 0 ? data : mockCountries
    const totalVisitors = displayData.reduce((acc, d) => acc + d.visitors, 0)

    // Helper to get country flag or name
    const getCountryLabel = (code: string) => {
        try {
            const displayNames = new Intl.DisplayNames(['en'], { type: 'region' });
            return displayNames.of(code) || code;
        } catch (e) {
            return code;
        }
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full"
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Traffic by Country</h3>
                <Globe size={18} className="text-gray-400" />
            </div>
            
            <div className="space-y-4">
                {displayData.slice(0, 5).map((item, i) => (
                    <div 
                        key={item.breakdown_value} 
                        className="group"
                    >
                        <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-gray-700">
                                    {getCountryLabel(item.breakdown_value)}
                                </span>
                                <span className="text-[10px] text-gray-400 font-medium uppercase">{item.breakdown_value}</span>
                            </div>
                            <span className="text-sm font-bold text-gray-900">{item.visitors.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${totalVisitors > 0 ? (item.visitors / totalVisitors) * 100 : 0}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className={`h-full rounded-full ${i === 0 ? 'bg-blue-500' : 'bg-blue-400 opacity-60'}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
