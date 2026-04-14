'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
}

export default function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-white/80">
        <span>Tiến độ</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        />
      </div>
    </div>
  )
}