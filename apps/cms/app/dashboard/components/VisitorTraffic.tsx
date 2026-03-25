'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Smartphone, Monitor, Tablet } from 'lucide-react'

interface VisitorTrafficProps {
  data?: {
    breakdown_value: string;
    visitors: number;
  }[]
}

const defaultDevices = [
  { name: 'Desktop', icon: <Monitor size={14} />, value: 58 },
  { name: 'Mobile', icon: <Smartphone size={14} />, value: 32 },
  { name: 'Tablet', icon: <Tablet size={14} />, value: 10 },
]

export default function VisitorTraffic({ data }: VisitorTrafficProps) {
  const displayDevices = data && data.length > 0 ? data.map(item => ({
    name: item.breakdown_value,
    icon: item.breakdown_value.toLowerCase().includes('mobile') ? <Smartphone size={14} /> :
      item.breakdown_value.toLowerCase().includes('tablet') ? <Tablet size={14} /> :
        <Monitor size={14} />,
    value: item.visitors,
  })) : defaultDevices

  const totalVisitors = displayDevices.reduce((acc, d) => acc + (typeof d.value === 'number' ? d.value : 0), 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full"
    >
      <h3 className="text-lg font-bold text-gray-900 mb-6">Traffic & Devices</h3>

      <div className="mb-8">
        <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Traffic Sources</p>
        <div className="flex h-3 rounded-full overflow-hidden mb-4 bg-gray-100">
          {displayDevices.map((device, i) => (
            <div
              key={device.name}
              style={{ width: `${totalVisitors > 0 ? (Number(device.value) / totalVisitors) * 100 : 33}%` }}
              className={`${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-indigo-400' : 'bg-purple-400'} h-full`}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-y-3">
          {displayDevices.map((device, i) => (
            <div key={device.name} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-indigo-400' : 'bg-purple-400'}`} />
              <span className="text-xs text-gray-600 font-medium">{device.name}</span>
              <span className="text-xs text-gray-400 ml-auto pr-4">
                {totalVisitors > 0 ? Math.round((Number(device.value) / totalVisitors) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Device Breakdown</p>
        <div className="space-y-3">
          {displayDevices.map((device) => (
            <div
              key={device.name}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-md bg-gray-100 text-gray-500">
                  {device.icon}
                </div>
                <span className="text-sm font-medium text-gray-700">{device.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-gray-900">{device.value.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
