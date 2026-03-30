import { motion } from 'framer-motion'
import type { SlideProps } from '../App'
import { TerminalAnimation } from '../components/TerminalAnimation'

export function WaitingSlide(_props: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 gap-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="text-6xl font-extrabold tracking-tight text-sol-base03 mb-3">
          Vibe Coding with{' '}
          <span className="gradient-text">Claude Code</span>
        </h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-1 bg-gradient-to-r from-cba-yellow to-cba-gold rounded-full mx-auto w-48"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-4 text-lg text-sol-base00 font-light"
        >
          From prompts to production — an interactive exploration
        </motion.p>
      </motion.div>

      {/* Terminal animation */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-3xl"
      >
        <TerminalAnimation className="cba-glow" />
      </motion.div>

      {/* Show of hands prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="mt-2 flex items-center gap-3 text-sol-base01 text-sm"
      >
        <span className="inline-block w-2 h-2 bg-cba-yellow rounded-full animate-pulse" />
        Waiting for everyone to join...
      </motion.div>
    </div>
  )
}
