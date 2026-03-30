import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

const sections = [
  {
    icon: '📊',
    title: 'Analysis of Sydney House Prices',
    description: 'Live EDA and model building',
    color: 'from-sol-blue to-sol-cyan',
  },
  {
    icon: '📋',
    title: 'Exploring Your Claude.md',
    description: 'Persistent agent instructions',
    color: 'from-sol-cyan to-sol-green',
  },
  {
    icon: '⚡',
    title: 'Exploring Skills',
    description: 'Reusable agent workflows',
    color: 'from-sol-green to-sol-yellow',
  },
  {
    icon: '🌉',
    title: 'Building Bridges',
    description: 'Enabling autonomous agents',
    color: 'from-cba-yellow to-sol-orange',
  },
  {
    icon: '🪝',
    title: 'Exploring Hooks',
    description: 'Structural enforcement',
    color: 'from-sol-orange to-sol-red',
  },
  {
    icon: '🚀',
    title: 'Harness Engineering',
    description: 'Power user topics',
    color: 'from-sol-red to-sol-magenta',
  },
]

// Layout positions: sub 0 = overview grid, sub 1-6 = highlight each, sub 7 = all visible summary
function getLayout(subSlide: number) {
  if (subSlide === 0 || subSlide === 7) {
    return sections.map((_, i) => ({
      col: i % 3,
      row: Math.floor(i / 3),
      highlighted: subSlide === 7 || false,
      visible: true,
    }))
  }
  // Sub 1-6: highlight one, dim others
  const activeIdx = subSlide - 1
  return sections.map((_, i) => ({
    col: i % 3,
    row: Math.floor(i / 3),
    highlighted: i === activeIdx,
    visible: true,
  }))
}

export function OutlineSlide({ subSlide }: SlideProps) {
  const layout = getLayout(subSlide)

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold text-sol-base03 mb-2"
      >
        What We'll Cover
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-sol-base00 mb-10 text-lg"
      >
        A journey from prompts to autonomous agents
      </motion.p>

      <div className="grid grid-cols-3 gap-5 max-w-5xl w-full">
        {sections.map((section, i) => {
          const pos = layout[i]
          const isHighlighted = subSlide === 0 || pos.highlighted
          const activeIdx = subSlide >= 1 && subSlide <= 6 ? subSlide - 1 : -1

          return (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: isHighlighted ? 1 : 0.25,
                y: 0,
                scale: pos.highlighted && subSlide >= 1 && subSlide <= 6 ? 1.05 : 1,
              }}
              transition={{
                duration: 0.5,
                delay: subSlide === 0 ? i * 0.1 : 0,
                layout: { duration: 0.4 },
              }}
              className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                isHighlighted
                  ? 'bg-white/80 border-cba-yellow/30 shadow-lg cba-glow'
                  : 'bg-sol-base2/40 border-sol-base2'
              }`}
            >
              {/* Active indicator line */}
              {pos.highlighted && subSlide >= 1 && subSlide <= 6 && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-cba-yellow to-cba-gold"
                />
              )}

              <div className="text-3xl mb-3">{section.icon}</div>
              <h3 className="text-lg font-semibold text-sol-base03 mb-1">{section.title}</h3>
              <p className="text-sm text-sol-base00">{section.description}</p>

              {/* Step number */}
              <div className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                isHighlighted ? 'bg-cba-yellow text-sol-base03' : 'bg-sol-base2 text-sol-base01'
              }`}>
                {i + 1}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Bottom message */}
      <AnimatePresence mode="wait">
        {subSlide === 7 && (
          <motion.p
            key="goal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-center text-sol-base01 text-lg max-w-2xl"
          >
            By the end, you'll know how to let your agent run autonomously —
            <span className="text-cba-gold font-semibold"> go get a coffee</span>, come back,
            and trust that it did something useful.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
