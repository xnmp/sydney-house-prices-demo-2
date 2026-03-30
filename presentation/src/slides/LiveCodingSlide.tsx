import { motion } from 'framer-motion'
import type { SlideProps } from '../App'
import { TerminalAnimation } from '../components/TerminalAnimation'

export function LiveCodingSlide(_props: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 relative">
      {/* Background gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-sol-base3 via-sol-base3 to-cba-yellow/5 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium mb-4">
          <span className="w-2 h-2 rounded-full bg-sol-red animate-pulse" />
          LIVE DEMO
        </div>
        <h2 className="text-4xl font-bold text-sol-base03">
          Live Vibe Coding
        </h2>
        <p className="text-sol-base00 mt-2">
          From raw data to insights — watch the agent work
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl"
      >
        <TerminalAnimation className="cba-glow" />
      </motion.div>

      {/* Floating hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="relative z-10 mt-6 flex gap-6 text-sm text-sol-base01"
      >
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sol-cyan" />
          Drop-down terminal overlay
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sol-green" />
          Agent writes, runs & analyzes
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sol-yellow" />
          Git commits along the way
        </span>
      </motion.div>
    </div>
  )
}
