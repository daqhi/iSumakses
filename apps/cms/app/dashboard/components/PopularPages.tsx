'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { usePostHog } from 'posthog-js/react'

const pages = [
  { url: '/', views: '12,450', bounce: '24%', trend: '+12%' },
  { url: '/events', views: '8,230', bounce: '12%', trend: '+8%' },
  { url: '/about', views: '4,105', bounce: '32%', trend: '-2%' },
  { url: '/partners', views: '2,890', bounce: '18%', trend: '+15%' },
  { url: '/contact', views: '1,450', bounce: '45%', trend: '+5%' },
]

export default function PopularPages() {
  const posthog = usePostHog()
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Popular Pages</h3>
        <button 
          onClick={() => posthog.capture('cms_view_all_pages_clicked')}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          View All
        </button>
      </div>

      <div className="space-y-4">
        {pages.map((page, i) => (
          <div 
            key={page.url} 
            onClick={() => posthog.capture('cms_popular_page_item_clicked', { page_url: page.url })}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-xs font-bold text-gray-500">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  {page.url}
                  <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <p className="text-[10px] text-gray-400">Bounce rate: {page.bounce}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900">{page.views}</p>
              <p className={`text-[10px] font-bold ${page.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {page.trend}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
