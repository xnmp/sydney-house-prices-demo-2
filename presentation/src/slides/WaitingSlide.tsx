import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { TerminalAnimation } from '../components/TerminalAnimation'
import { MessageSquare, Bot, Timer, ThumbsUp } from 'lucide-react'

const showOfHands = [
  { icon: MessageSquare, text: "Who's used ChatGPT to code?", color: 'text-sol-blue' },
  { icon: Bot, text: "Who's used an agent like Claude Code or Roo Code?", color: 'text-sol-violet' },
  { icon: Timer, text: "Who's let an agent run for 5+ minutes?", color: 'text-sol-orange' },
  { icon: ThumbsUp, text: '...and it went well?', color: 'text-sol-green' },
]

export function WaitingSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 gap-6">
      <AnimatePresence mode="wait">
        {subSlide === 0 ? (
          <motion.div
            key="waiting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-6 w-full"
          >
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
                transition={{ delay: 0.8 }}
                className="mt-4 text-lg text-sol-base00 font-light"
              >
                From prompts to production &mdash; an interactive exploration
              </motion.p>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-full max-w-3xl flex gap-6 items-start"
            >
              <div className="flex-1">
                <TerminalAnimation className="cba-glow" />
              </div>
              <motion.img
                src="/images/slide-hero.png"
                alt=""
                className="w-48 h-48 rounded-2xl object-cover border border-sol-base2 shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </motion.div>

            {/* Waiting indicator with slow pulse */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="mt-2 flex items-center gap-3 text-sol-base01 text-sm"
            >
              <span className="inline-block w-2 h-2 bg-cba-yellow rounded-full animate-pulse-slow" />
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                Waiting for everyone to join...
              </motion.span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key={`hands-${subSlide}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-8"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-sol-base03 mb-2"
            >
              Show of hands...
            </motion.h2>

            <div className="space-y-4 w-full max-w-xl">
              {showOfHands.slice(0, subSlide).map((item, i) => {
                const Icon = item.icon
                const isLatest = i === subSlide - 1
                return (
                  <motion.div
                    key={i}
                    initial={isLatest ? { opacity: 0, x: -30, scale: 0.9 } : {}}
                    animate={{ opacity: isLatest ? 1 : 0.5, x: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${
                      isLatest
                        ? 'bg-white/80 border-cba-yellow/30 shadow-lg cba-glow'
                        : 'bg-sol-base2/40 border-sol-base2'
                    }`}
                  >
                    <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      isLatest ? 'bg-cba-yellow/15' : 'bg-sol-base2'
                    }`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <span className={`text-xl ${isLatest ? 'font-semibold text-sol-base03' : 'text-sol-base01'}`}>
                      {item.text}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
