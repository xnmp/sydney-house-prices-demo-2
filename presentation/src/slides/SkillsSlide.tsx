import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

function SkillsIntro() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-4xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        What If The Client Wants <span className="gradient-text">Melbourne</span> Too?
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-4 text-xl text-sol-base01"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="p-4 rounded-xl bg-sol-base2/60 text-center"
        >
          <div className="text-3xl mb-2">🔄</div>
          <p className="text-sm font-medium">Re-run everything?</p>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="text-4xl"
        >
          →
        </motion.span>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="p-4 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30 text-center cba-glow"
        >
          <div className="text-3xl mb-2">⚡</div>
          <p className="text-sm font-medium">Turn it into a Skill</p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="w-full max-w-2xl p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
      >
        <h3 className="font-semibold text-sol-base03 mb-3">Skills are...</h3>
        <ul className="space-y-2.5 text-sol-base01">
          <li className="flex items-start gap-2">
            <span className="text-cba-yellow mt-0.5">●</span>
            Additional context activated in certain situations
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cba-yellow mt-0.5">●</span>
            Can be written by Claude itself
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cba-yellow mt-0.5">●</span>
            Only loaded when relevant — don't waste context window
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cba-yellow mt-0.5">●</span>
            Reusable across projects
          </li>
        </ul>
      </motion.div>
    </motion.div>
  )
}

function SkillAnatomy() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-6 max-w-4xl w-full"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Anatomy of a Skill
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full rounded-2xl overflow-hidden border border-sol-base2 shadow-lg"
      >
        <div className="bg-sol-base02 px-4 py-2 text-xs font-mono text-sol-base1 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-sol-red/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-sol-yellow/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-sol-green/60" />
          </div>
          .claude/skills/eda-pipeline.md
        </div>
        <div className="bg-sol-base03 p-5 font-mono text-sm leading-relaxed">
          <div className="text-sol-base01">---</div>
          <div><span className="text-sol-yellow">name</span><span className="text-sol-base01">:</span> <span className="text-sol-cyan">eda-pipeline</span></div>
          <div><span className="text-sol-yellow">description</span><span className="text-sol-base01">:</span> <span className="text-sol-cyan">EDA and modelling pipeline for tabular datasets</span></div>
          <div><span className="text-sol-yellow">trigger</span><span className="text-sol-base01">:</span> <span className="text-sol-cyan">when user asks to explore or analyze a dataset</span></div>
          <div className="text-sol-base01">---</div>
          <div className="mt-3 text-sol-base1">
            <div className="text-sol-green"># EDA Pipeline Skill</div>
            <div className="mt-2">When analyzing a new dataset:</div>
            <div className="mt-1 text-sol-base0">1. Clean data quality issues first</div>
            <div className="text-sol-base0">2. Run exploratory analysis with visualizations</div>
            <div className="text-sol-base0">3. Train LightGBM model with k-fold CV</div>
            <div className="text-sol-base0">4. Generate interactive HTML report</div>
            <div className="text-sol-base0">5. Apply CBA light theme</div>
            <div className="text-sol-base0">6. Git commit after each major step</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-6 text-sm text-sol-base01"
      >
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sol-yellow" />
          YAML frontmatter defines when to activate
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sol-green" />
          Markdown body provides the instructions
        </span>
      </motion.div>
    </motion.div>
  )
}

function SkillDemo() {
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
        Skills in Action
      </h2>

      <div className="max-w-lg text-center space-y-4 text-sol-base01">
        <p>
          <span className="font-semibold text-sol-base03">Step 1:</span> Ask Claude to turn our pipeline into a skill
        </p>
        <p>
          <span className="font-semibold text-sol-base03">Step 2:</span> Open a new session with Melbourne data
        </p>
        <p>
          <span className="font-semibold text-sol-base03">Step 3:</span> Prompt:
          <code className="ml-1 px-2 py-0.5 rounded bg-sol-base2 text-sol-violet text-sm">
            "analyze the Melbourne housing dataset"
          </code>
        </p>
        <p>
          <span className="font-semibold text-sol-base03">Step 4:</span> The skill activates automatically
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-4 p-5 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30 max-w-md text-center"
      >
        <p className="text-sm text-sol-base01">
          <span className="font-semibold text-sol-base03">Key insight:</span> Skills don't give superpowers —
          they save time, tokens, and manual guidance by encoding what you've already figured out.
        </p>
      </motion.div>
    </motion.div>
  )
}

export function SkillsSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && <SkillsIntro key="intro" />}
        {subSlide === 1 && <SkillAnatomy key="anatomy" />}
        {subSlide === 2 && <SkillDemo key="demo" />}
      </AnimatePresence>
    </div>
  )
}
