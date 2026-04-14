'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'success'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: Variant
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

const variantClassMap: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-cyan-500/40',
  secondary:
    'bg-gradient-to-r from-fuchsia-400 to-rose-400 text-slate-950 shadow-fuchsia-500/40',
  ghost:
    'bg-white/10 text-white border border-white/30 shadow-black/20',
  success:
    'bg-gradient-to-r from-emerald-400 to-lime-400 text-slate-950 shadow-emerald-500/40',
}

export default function GradientButton({
  children,
  onClick,
  disabled,
  variant = 'primary',
  className = '',
  type = 'button',
}: GradientButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.15 }}
      onClick={onClick}
      disabled={disabled}
      className={[
        'rounded-2xl px-5 py-3 text-sm font-semibold',
        'backdrop-blur-md shadow-lg transition-all duration-200',
        'disabled:cursor-not-allowed disabled:opacity-45',
        variantClassMap[variant],
        className,
      ].join(' ')}
    >
      {children}
    </motion.button>
  )
}