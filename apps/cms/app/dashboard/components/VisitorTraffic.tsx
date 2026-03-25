'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Globe, Smartphone, Monitor, Tablet } from 'lucide-react'
import { usePostHog } from 'posthog-js/react'

const trafficSources = [
  { name: 'Direct', value: 45, color: 'bg-blue-500' },
  { name: 'Social', value: 25, color: 'bg-indigo-400' },
  { name: 'Referral', value: 15, color: 'bg-purple-400' },
  { name: 'Other', value: 15, color: 'bg-gray-300' },
]

const devices = [
  { name: 'Desktop', icon: <Monitor size={14} />, value: '58%', trend: '+2%' },
  { name: 'Mobile', icon: <Smartphone size={14} />, value: '32%', trend: '+5%' },
  { name: 'Tablet', icon: <Tablet size={14} />, value: '10%', trend: '-1%' },
]

export default function VisitorTraffic() {
  const posthog = usePostHog()
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
    >
      <h3 className="text-lg font-bold text-gray-900 mb-6">Traffic & Devices</h3>

      <div className="mb-8">
        <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Traffic Sources</p>
        <div className="flex h-3 rounded-full overflow-hidden mb-4">
          {trafficSources.map((source) => (
            <div 
              key={source.name} 
              style={{ width: `${source.value}%` }} 
              className={`${source.color} h-full`}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-y-3">
          {trafficSources.map((source) => (
            <div key={source.name} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${source.color}`} />
              <span className="text-xs text-gray-600 font-medium">{source.name}</span>
              <span className="text-xs text-gray-400 ml-auto pr-4">{source.value}%</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Device Breakdown</p>
        <div className="space-y-3">
          {devices.map((device) => (
            <div 
              key={device.name} 
              onClick={() => posthog.capture('cms_device_item_clicked', { device_name: device.name })}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-md bg-gray-100 text-gray-500">
                  {device.icon}
                </div>
                <span className="text-sm font-medium text-gray-700">{device.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-gray-900">{device.value}</span>
                <span className={`text-[10px] ml-2 font-bold ${device.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {device.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
