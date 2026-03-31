import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { BarChart3, FileText, Zap, Waypoints, Anchor, Rocket } from 'lucide-react'

const sections = [
  {
    Icon: BarChart3,
    title: 'Analysis of Sydney House Prices',
    description: 'Live EDA and model building',
    color: 'text-sol-blue',
    bg: 'bg-sol-blue/10',
    image: '/images/outline-analysis.png',
  },
  {
    Icon: FileText,
    title: 'Exploring Your Claude.md',
    description: 'Persistent agent instructions',
    color: 'text-sol-cyan',
    bg: 'bg-sol-cyan/10',
    image: '/images/outline-claudemd.png',
  },
  {
    Icon: Zap,
    title: 'Exploring Skills',
    description: 'Reusable agent workflows',
    color: 'text-sol-green',
    bg: 'bg-sol-green/10',
    image: '/images/outline-skills.png',
  },
  {
    Icon: Waypoints,
    title: 'Building Bridges',
    description: 'Enabling autonomous agents',
    color: 'text-cba-gold',
    bg: 'bg-cba-yellow/10',
    image: '/images/outline-bridges.png',
  },
  {
    Icon: Anchor,
    title: 'Exploring Hooks',
    description: 'Structural enforcement',
    color: 'text-sol-orange',
    bg: 'bg-sol-orange/10',
    image: '/images/outline-hooks.png',
  },
  {
    Icon: Rocket,
    title: 'Harness Engineering',
    description: 'Power user topics',
    color: 'text-sol-red',
    bg: 'bg-sol-red/10',
    image: '/images/outline-harness.png',
  },
]

export function OutlineSlide({ subSlide }: SlideProps) {
  const activeIdx = subSlide >= 1 && subSlide <= 6 ? subSlide - 1 : -1

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-sol-base03 mb-2"
      >
        What We'll Cover
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sol-base00 mb-8 text-lg"
      >
        A journey from prompts to autonomous agents
      </motion.p>

      <div className="flex gap-6 w-full max-w-6xl">
        {/* Grid of cards */}
        <div className={`grid grid-cols-3 gap-4 transition-all duration-500 ${activeIdx >= 0 ? 'w-1/2' : 'w-full'}`}>
          {sections.map((section, i) => {
            const isActive = i === activeIdx
            const isVisible = subSlide === 0 || subSlide === 7 || isActive || i < activeIdx
            const Icon = section.Icon

            return (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isVisible ? (isActive || subSlide === 0 || subSlide === 7 ? 1 : 0.35) : 0.15,
                  y: 0,
                  scale: isActive ? 1.03 : 1,
                }}
                transition={{ duration: 0.4, delay: subSlide === 0 ? i * 0.08 : 0 }}
                className={`relative rounded-2xl p-5 border transition-all duration-300 ${
                  isActive
                    ? 'bg-white/90 border-cba-yellow/40 shadow-lg cba-glow'
                    : 'bg-white/60 border-sol-base2'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeBar"
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-cba-yellow to-cba-gold"
                  />
                )}
                <div className={`w-10 h-10 rounded-xl ${section.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${section.color}`} />
                </div>
                <h3 className="text-base font-semibold text-sol-base03 mb-1">{section.title}</h3>
                <p className="text-xs text-sol-base00">{section.description}</p>

                <div className={`absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  isActive ? 'bg-cba-yellow text-sol-base03' : 'bg-sol-base2 text-sol-base01'
                }`}>
                  {i + 1}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Expanded illustration panel when a section is active */}
        <AnimatePresence mode="wait">
          {activeIdx >= 0 && (
            <motion.div
              key={`detail-${activeIdx}`}
              initial={{ opacity: 0, x: 40, width: 0 }}
              animate={{ opacity: 1, x: 0, width: '50%' }}
              exit={{ opacity: 0, x: 40, width: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-sol-base2 bg-white/80 shadow-xl overflow-hidden flex flex-col"
            >
              <img
                src={sections[activeIdx].image}
                alt={sections[activeIdx].title}
                className="w-full h-56 object-cover bg-sol-base2"
                onError={(e) => {
                  const el = e.target as HTMLImageElement
                  el.style.background = 'linear-gradient(135deg, #eee8d5 0%, #FFCC0015 50%, #eee8d5 100%)'
                  el.src = ''
                }}
              />
              <div className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  {(() => { const Icon = sections[activeIdx].Icon; return <Icon className={`w-6 h-6 ${sections[activeIdx].color}`} /> })()}
                  <h3 className="text-xl font-bold text-sol-base03">{sections[activeIdx].title}</h3>
                </div>
                <p className="text-sol-base01 leading-relaxed">
                  {sections[activeIdx].description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom summary */}
      <AnimatePresence mode="wait">
        {subSlide === 7 && (
          <motion.p
            key="goal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-center text-sol-base01 text-lg max-w-2xl"
          >
            By the end, you'll know how to let your agent run autonomously &mdash;
            <span className="text-cba-gold font-semibold"> go get a coffee</span>, come back,
            and trust that it did something useful.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
