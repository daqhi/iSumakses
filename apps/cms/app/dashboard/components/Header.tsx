import React from 'react'

export default function Header({ title, description }: { title: string, description: string }) {
  return (
    <div className="p-2">
        <div className="text-3xl font-semibold">{title}</div>
        <div className="mt-2 text-gray-500">{description}</div>
    </div>
  )
}
