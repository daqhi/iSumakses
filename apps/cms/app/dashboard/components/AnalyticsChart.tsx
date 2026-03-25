'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface DataPoint {
    label: string
    v1: number
    v2: number
}

const mockData: DataPoint[] = [
    { label: 'Mon', v1: 120, v2: 240 },
    { label: 'Tue', v1: 150, v2: 320 },
    { label: 'Wed', v1: 450, v2: 580 },
    { label: 'Thu', v1: 300, v2: 410 },
    { label: 'Fri', v1: 520, v2: 690 },
    { label: 'Sat', v1: 380, v2: 430 },
    { label: 'Sun', v1: 190, v2: 210 },
]

export default function AnalyticsChart() {
    const max = 800
    const width = 600
    const height = 240
    
    const getPoints = (dataIndex: 'v1' | 'v2') => {
        return mockData.map((d, i) => {
            const x = (i / (mockData.length - 1)) * width
            const y = height - (d[dataIndex] / max) * height
            return `${x},${y}`
        }).join(' ')
    }

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Visitor Overview</h3>
                    <p className="text-sm text-gray-500">Weekly traffic data</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-xs text-gray-600">Unique Visitors</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-indigo-200" />
                        <span className="text-xs text-gray-600">Page Views</span>
                    </div>
                </div>
            </div>

            <div className="relative w-full overflow-hidden" style={{ minHeight: height }}>
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                    {/* Grid lines */}
                    {[0, 200, 400, 600, 800].map((v) => {
                        const y = height - (v / max) * height
                        return (
                            <line 
                                key={v}
                                x1="0" 
                                y1={y} 
                                x2={width} 
                                y2={y} 
                                stroke="#f1f5f9" 
                                strokeWidth="1" 
                            />
                        )
                    })}

                    {/* Area 2 (Page Views) */}
                    <motion.path
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d={`M 0,${height} L ${getPoints('v2')} L ${width},${height} Z`}
                        fill="url(#gradient-v2)"
                        className="opacity-30"
                    />

                    {/* Path 2 (Page Views) */}
                    <motion.polyline
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        fill="none"
                        stroke="#818cf8"
                        strokeWidth="2"
                        points={getPoints('v2')}
                        strokeDasharray="4 2"
                    />

                    {/* Area 1 (Unique Visitors) */}
                    <motion.path
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        d={`M 0,${height} L ${getPoints('v1')} L ${width},${height} Z`}
                        fill="url(#gradient-v1)"
                        className="opacity-20"
                    />

                    {/* Path 1 (Unique Visitors) */}
                    <motion.polyline
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        points={getPoints('v1')}
                    />

                    {/* Data points */}
                    {mockData.map((d, i) => {
                        const x = (i / (mockData.length - 1)) * width
                        const y = height - (d.v1 / max) * height
                        return (
                            <motion.circle
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1 + i * 0.1 }}
                                cx={x}
                                cy={y}
                                r="4"
                                fill="white"
                                stroke="#3b82f6"
                                strokeWidth="2"
                            />
                        )
                    })}

                    <defs>
                        <linearGradient id="gradient-v1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="gradient-v2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="flex justify-between mt-4 px-2">
                {mockData.map((d) => (
                    <span key={d.label} className="text-xs font-medium text-gray-400">
                        {d.label}
                    </span>
                ))}
            </div>
        </div>
    )
}
