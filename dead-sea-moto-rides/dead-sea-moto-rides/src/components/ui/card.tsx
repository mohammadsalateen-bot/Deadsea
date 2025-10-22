
import React from 'react'
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...p }) => (
  <div {...p} className={`bg-white border rounded-3xl shadow-sm ${className}`} />
)
export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...p }) => (
  <div {...p} className={`p-6 ${className}`} />
)
export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className='', ...p }) => (
  <h3 {...p} className={`font-bold text-xl ${className}`} />
)
export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...p }) => (
  <div {...p} className={`px-6 pb-6 ${className}`} />
)
