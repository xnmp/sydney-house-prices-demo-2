import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

function DRYAnalogy() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-10 max-w-4xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        The DRY Principle — for Prompts
      </h2>

      <div className="grid grid-cols-2 gap-8 w-full">
        {/* Code DRY */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
        >
          <div className="text-sm font-semibold text-sol-blue mb-3 uppercase tracking-wide">In Code</div>
          <div className="font-mono text-sm bg-sol-base03 text-sol-base1 rounded-lg p-4 mb-4">
            <div className="text-sol-base01">{'// Repeated logic?'}</div>
            <div className="text-sol-green">{'→ Extract a function'}</div>
          </div>
          <p className="text-sol-base01 text-sm">
            Repeated logic leads to a helper function. You wouldn't copy-paste the same code everywhere.
          </p>
        </motion.div>

        {/* Prompt DRY */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow"
        >
          <div className="text-sm font-semibold text-cba-gold mb-3 uppercase tracking-wide">In Prompts</div>
          <div className="font-mono text-sm bg-sol-base03 text-sol-base1 rounded-lg p-4 mb-4">
            <div className="text-sol-base01">{'// Repeated instruction?'}</div>
            <div className="text-cba-yellow">{'→ Add to Claude.md'}</div>
          </div>
          <p className="text-sol-base01 text-sm">
            Repeated prompts lead to including it in <code className="text-sol-violet">Claude.md</code>.
            Like "please git commit" — say it once, not every time.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function WhatIsClaudeMd() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-3xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        What is <span className="font-mono text-sol-violet">Claude.md</span>?
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full p-8 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
      >
        <div className="flex items-start gap-6">
          <div className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cba-yellow to-cba-gold flex items-center justify-center text-2xl font-bold text-sol-base03 font-mono">
            .md
          </div>
          <div>
            <p className="text-lg text-sol-base03 font-medium mb-4">
              A markdown file that gets loaded at the start of <span className="font-semibold">every session</span>.
            </p>
            <ul className="space-y-3 text-sol-base01">
              <li className="flex items-start gap-2">
                <span className="text-cba-yellow mt-0.5">●</span>
                Instructions persist across conversations
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cba-yellow mt-0.5">●</span>
                Lives in your project root — version controlled
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cba-yellow mt-0.5">●</span>
                Changes require a session restart to take effect
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cba-yellow mt-0.5">●</span>
                The single most impactful thing you can configure
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-2 text-sm text-sol-base01"
      >
        <span className="w-2 h-2 rounded-full bg-sol-green" />
        Demo: add "git commit" rule, then quit & resume
      </motion.div>
    </motion.div>
  )
}

function DemoBackground() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-6"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium">
        <span className="w-2 h-2 rounded-full bg-sol-red animate-pulse" />
        LIVE DEMO
      </div>
      <h2 className="text-4xl font-bold text-sol-base03">
        Claude.md in Action
      </h2>
      <div className="max-w-lg text-center space-y-3 text-sol-base01">
        <p>1. Open Claude.md and add the git commit rule</p>
        <p>2. Quit and resume Claude Code</p>
        <p>3. Prompt: <code className="px-2 py-0.5 rounded bg-sol-base2 text-sol-violet text-sm">"make the report CBA light themed"</code></p>
        <p>4. Verify the auto-commit happened</p>
      </div>
    </motion.div>
  )
}

export function ClaudeMdSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && <DRYAnalogy key="dry" />}
        {subSlide === 1 && <WhatIsClaudeMd key="what" />}
        {subSlide === 2 && <DemoBackground key="demo" />}
      </AnimatePresence>
    </div>
  )
}
