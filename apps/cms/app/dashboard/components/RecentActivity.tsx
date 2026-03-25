'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { User, Calendar, Image as ImageIcon, MessageSquare } from 'lucide-react'
import { usePostHog } from 'posthog-js/react'

const activities = [
  { id: 1, user: 'Admin', action: 'updated event', target: 'Annual Gala 2026', time: '2 hours ago', icon: <Calendar size={14} />, color: 'blue' },
  { id: 2, user: 'John D.', action: 'uploaded 5 images to', target: 'Media Library', time: '5 hours ago', icon: <ImageIcon size={14} />, color: 'purple' },
  { id: 3, user: 'Sarah W.', action: 'replied to FAQ', target: 'Sustainability Program', time: 'Yesterday', icon: <MessageSquare size={14} />, color: 'green' },
  { id: 4, user: 'System', action: 'back-up completed', target: 'Supabase DB', time: 'Yesterday', icon: <User size={14} />, color: 'gray' },
]

export default function RecentActivity() {
  const posthog = usePostHog()
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    green: 'bg-green-50 text-green-600',
    gray: 'bg-gray-50 text-gray-600',
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
    >
      <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
      
      <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-gray-100">
        {activities.map((activity) => (
          <div 
            key={activity.id} 
            onClick={() => posthog.capture('cms_activity_item_clicked', { activity_id: activity.id, target: activity.target })}
            className="relative flex gap-4 pl-10 group cursor-pointer"
          >
            <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-transform group-hover:scale-110 ${colorClasses[activity.color as keyof typeof colorClasses]}`}>
              {activity.icon}
            </div>
            <div>
              <p className="text-sm text-gray-600">
                <span className="font-bold text-gray-900">{activity.user}</span>{' '}
                {activity.action}{' '}
                <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer">{activity.target}</span>
              </p>
              <p className="text-[11px] text-gray-400 font-medium mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => posthog.capture('cms_view_all_activity_clicked')}
        className="w-full mt-6 py-2.5 text-xs font-bold text-gray-500 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all"
      >
        View All Activity
      </button>
    </motion.div>
  )
}
