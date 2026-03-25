'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface ChartDataPoint {
    label: string
    visitors: number
    views: number
}

interface AnalyticsChartProps {
    data?: ChartDataPoint[]
}

const mockData: ChartDataPoint[] = [
    { label: 'Mon', visitors: 120, views: 240 },
    { label: 'Tue', visitors: 150, views: 320 },
    { label: 'Wed', visitors: 450, views: 580 },
    { label: 'Thu', visitors: 300, views: 410 },
    { label: 'Fri', visitors: 520, views: 690 },
    { label: 'Sat', visitors: 380, views: 430 },
    { label: 'Sun', visitors: 190, views: 210 },
]

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
    const displayData = data && data.length > 0 ? data : mockData
    const [tooltip, setTooltip] = useState<{ x: number; y: number; point: ChartDataPoint } | null>(null)

    const width = 600
    const height = 240
    const paddingLeft = 48
    const chartWidth = width - paddingLeft
    const max = Math.max(...displayData.flatMap(d => [d.visitors, d.views]), 1) * 1.2

    const totalVisitors = displayData.reduce((acc, d) => acc + d.visitors, 0)
    const totalViews = displayData.reduce((acc, d) => acc + d.views, 0)

    const getX = (i: number) =>
        paddingLeft + (displayData.length === 1 ? chartWidth / 2 : (i / (displayData.length - 1)) * chartWidth)

    const getY = (value: number) => height - (value / max) * height

    const getPoints = (key: 'visitors' | 'views') =>
        displayData.map((d, i) => `${getX(i)},${getY(d[key])}`).join(' ')

    const yGridValues = [0, 0.25, 0.5, 0.75, 1]

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full">
            {/* Header with totals */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Visitor Overview</h3>
                    <p className="text-sm text-gray-500">Weekly traffic data</p>
                </div>
                <div className="flex gap-6">
                    <div className="text-right">
                        <div className="flex items-center gap-2 justify-end mb-1">
                            <div className="w-3 h-3 rounded-full bg-blue-500" />
                            <span className="text-xs text-gray-500">Unique Visitors</span>
                        </div>
                        <p className="text-lg font-bold text-gray-900">{totalVisitors.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center gap-2 justify-end mb-1">
                            <div className="w-3 h-3 rounded-full bg-indigo-300" />
                            <span className="text-xs text-gray-500">Page Views</span>
                        </div>
                        <p className="text-lg font-bold text-gray-900">{totalViews.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <div className="relative w-full" style={{ minHeight: height }}>
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-full overflow-visible"
                    onMouseLeave={() => setTooltip(null)}
                >
                    {/* Y-axis labels + grid lines */}
                    {yGridValues.map((v) => {
                        const y = getY(v * max)
                        const label = Math.round(v * max)
                        return (
                            <g key={v}>
                                <line x1={paddingLeft} y1={y} x2={width} y2={y} stroke="#f1f5f9" strokeWidth="1" />
                                <text
                                    x={paddingLeft - 6}
                                    y={y + 4}
                                    textAnchor="end"
                                    fontSize="10"
                                    fill="#94a3b8"
                                    fontFamily="sans-serif"
                                >
                                    {label >= 1000 ? `${(label / 1000).toFixed(1)}k` : label}
                                </text>
                            </g>
                        )
                    })}

                    {/* Area: Page Views */}
                    <motion.path
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                        d={`M ${paddingLeft},${height} L ${getPoints('views')} L ${width},${height} Z`}
                        fill="url(#gradient-views)"
                        className="opacity-30"
                    />

                    {/* Line: Page Views */}
                    <motion.polyline
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                        fill="none"
                        stroke="#818cf8"
                        strokeWidth="2"
                        points={getPoints('views')}
                        strokeDasharray="4 2"
                    />

                    {/* Area: Unique Visitors */}
                    <motion.path
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, ease: 'easeInOut' }}
                        d={`M ${paddingLeft},${height} L ${getPoints('visitors')} L ${width},${height} Z`}
                        fill="url(#gradient-visitors)"
                        className="opacity-20"
                    />

                    {/* Line: Unique Visitors */}
                    <motion.polyline
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, ease: 'easeInOut' }}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        points={getPoints('visitors')}
                    />

                    {/* Hover zones + dots */}
                    {displayData.map((d, i) => {
                        const x = getX(i)
                        const y = getY(d.visitors)
                        return (
                            <g key={i}>
                                {/* Invisible wide hit area */}
                                <rect
                                    x={x - 20}
                                    y={0}
                                    width={40}
                                    height={height}
                                    fill="transparent"
                                    onMouseEnter={() => setTooltip({ x, y, point: d })}
                                />
                                {/* Vertical hover line */}
                                {tooltip?.point === d && (
                                    <line
                                        x1={x} y1={0} x2={x} y2={height}
                                        stroke="#e2e8f0"
                                        strokeWidth="1"
                                        strokeDasharray="3 2"
                                    />
                                )}
                                <motion.circle
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 1 + i * 0.1 }}
                                    cx={x}
                                    cy={y}
                                    r={tooltip?.point === d ? 6 : 4}
                                    fill="white"
                                    stroke="#3b82f6"
                                    strokeWidth="2"
                                />
                            </g>
                        )
                    })}

                    <defs>
                        <linearGradient id="gradient-visitors" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="gradient-views" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Tooltip */}
                {tooltip && (
                    <div
                        className="absolute z-10 pointer-events-none"
                        style={{
                            left: `${(tooltip.x / width) * 100}%`,
                            top: `${(tooltip.y / height) * 100}%`,
                            transform: 'translate(-50%, -120%)',
                        }}
                    >
                        <div className="bg-gray-900 text-white rounded-xl px-3 py-2 shadow-lg text-xs whitespace-nowrap">
                            <p className="font-bold text-white mb-1">{tooltip.point.label}</p>
                            <div className="flex items-center gap-1.5 mb-0.5">
                                <div className="w-2 h-2 rounded-full bg-blue-400" />
                                <span className="text-gray-300">Visitors:</span>
                                <span className="font-semibold">{tooltip.point.visitors.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-indigo-300" />
                                <span className="text-gray-300">Views:</span>
                                <span className="font-semibold">{tooltip.point.views.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex justify-between mt-4" style={{ paddingLeft: paddingLeft }}>
                {displayData.map((d) => (
                    <span key={d.label} className="text-xs font-medium text-gray-400">
                        {d.label}
                    </span>
                ))}
            </div>
        </div>
    )
}