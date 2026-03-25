'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || 'http://localhost:3010'

interface PopularPagesProps {
  data?: {
    breakdown_value: string;
    visitors: number;
    views: number;
    sessions: number;
  }[]
}

interface DisplayPage {
  path: string;
  views: number;
  visitors: number;
  trend: number;
}

const mockData: DisplayPage[] = [
  { path: '/', views: 12450, visitors: 8200, trend: 12.5 },
  { path: '/events', views: 8120, visitors: 5400, trend: 8.2 },
  { path: '/programs', views: 5400, visitors: 3100, trend: -2.4 },
  { path: '/about', views: 3200, visitors: 2100, trend: 4.1 },
  { path: '/contact', views: 1500, visitors: 980, trend: 0.5 },
]

export default function PopularPages({ data }: PopularPagesProps) {
  const displayData: DisplayPage[] = data && data.length > 0
    ? data.map(item => ({
      path: item.breakdown_value,
      views: item.views,
      visitors: item.visitors,
      trend: 0,
    }))
    : mockData

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Popular Pages</h3>
      </div>

      <div className="space-y-4">
        {displayData.map((page, i) => (
          <div
            key={page.path}
            onClick={() => window.open(`${WEBSITE_URL}${page.path}`, '_blank')}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-xs font-bold text-gray-500">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  {page.path}
                  <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[10px] text-gray-400">Visitors: {page.visitors.toLocaleString()}</p>
                    <span className="w-1 h-1 rounded-full bg-gray-200" />
                    <p className="text-[10px] text-gray-400">Views: {page.views.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">{page.views.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}