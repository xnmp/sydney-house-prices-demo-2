import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import { Zap, ArrowRight, RefreshCw, Radio, FileText } from 'lucide-react'

function SkillsIntro() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-4xl">
      <h2 className="text-4xl font-bold text-sol-base03">
        What If The Client Wants <span className="gradient-text">Melbourne</span> Too?
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-6 text-xl text-sol-base01"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="p-5 rounded-xl bg-sol-base2/60 text-center border border-sol-base2"
        >
          <RefreshCw className="w-8 h-8 text-sol-base01 mx-auto mb-2" />
          <p className="text-sm font-medium">Re-run everything?</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
        >
          <ArrowRight className="w-8 h-8 text-sol-base01" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="p-5 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30 text-center cba-glow"
        >
          <Zap className="w-8 h-8 text-cba-gold mx-auto mb-2" />
          <p className="text-sm font-medium">Turn it into a Skill</p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium"
      >
        <Radio className="w-3.5 h-3.5 animate-pulse" />
        DEMO &mdash; turn our pipeline into a skill, then talk through anatomy while it runs
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="w-full max-w-2xl p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
      >
        <h3 className="font-semibold text-sol-base03 mb-3">Skills are...</h3>
        <ul className="space-y-2.5 text-sol-base01">
          {[
            'Additional context activated in certain situations',
            'Can be written by Claude itself',
            'Only loaded when relevant \u2014 don\u2019t waste context window',
            'Reusable across projects',
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="flex items-start gap-2"
            >
              <ArrowRight className="w-3.5 h-3.5 text-cba-yellow mt-1 shrink-0" />
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

function SkillAnatomy() {
  const [visibleLines, setVisibleLines] = useState(0)
  const codeLines = [
    { color: 'text-sol-base1', text: '---' },
    { color: '', text: '' },
    { color: 'text-sol-yellow', text: 'name: eda-pipeline' },
    { color: 'text-sol-yellow', text: 'description: Automated EDA pipeline for tabular' },
    { color: 'text-sol-yellow', text: '  datasets. Use when user asks to explore or' },
    { color: 'text-sol-yellow', text: '  analyze a dataset.' },
    { color: '', text: '' },
    { color: 'text-sol-base1', text: '---' },
    { color: '', text: '' },
    { color: 'text-sol-green', text: '# EDA Pipeline Skill' },
    { color: '', text: '' },
    { color: 'text-sol-base01', text: 'When analyzing a new dataset:' },
    { color: 'text-sol-base01', text: '1. Clean data quality issues first' },
    { color: 'text-sol-base01', text: '2. Run exploratory analysis with visualizations' },
    { color: 'text-sol-base01', text: '3. Train LightGBM model with k-fold CV' },
    { color: 'text-sol-base01', text: '4. Generate interactive HTML report' },
    { color: 'text-sol-base01', text: '5. Apply CBA light theme' },
    { color: 'text-sol-base01', text: '6. Git commit after each major step' },
  ]

  useEffect(() => {
    const timers = codeLines.map((_, i) =>
      setTimeout(() => setVisibleLines(i + 1), 200 + i * 120)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">Anatomy of a Skill</h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full rounded-2xl overflow-hidden border border-sol-base1/20 shadow-lg"
      >
        <div className="bg-sol-base3 px-4 py-2 text-xs font-mono text-sol-base01 flex items-center gap-2 border-b border-sol-base1/20">
          <FileText className="w-3 h-3" />
          .claude/skills/eda-pipeline.md
        </div>
        <div className="bg-sol-base2 p-5 font-mono text-sm leading-relaxed">
          {codeLines.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={line.color || 'h-4'}
            >
              {line.text}
            </motion.div>
          ))}
          {visibleLines < codeLines.length && (
            <span className="cursor-blink text-sol-violet">|</span>
          )}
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
          YAML frontmatter: name + description (includes trigger)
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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-3xl">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium">
        <Radio className="w-3.5 h-3.5 animate-pulse" />
        LIVE DEMO
      </div>
      <h2 className="text-4xl font-bold text-sol-base03">Skills in Action</h2>

      <div className="w-full space-y-4">
        {[
          { step: '1', text: 'Ask Claude to turn our pipeline into a skill', icon: Zap },
          { step: '2', text: 'Open a new session with Melbourne data', icon: RefreshCw },
          { step: '3', text: '"analyze the Melbourne housing dataset"', icon: ArrowRight, isCode: true },
          { step: '4', text: 'The skill activates automatically!', icon: Zap },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/80 border border-sol-base2 shadow-sm"
            >
              <div className="shrink-0 w-10 h-10 rounded-xl bg-cba-yellow/10 flex items-center justify-center">
                <span className="text-sm font-bold text-cba-gold">{item.step}</span>
              </div>
              <Icon className="w-4 h-4 text-sol-base01 shrink-0" />
              <span className={`${item.isCode ? 'font-mono text-sol-violet text-sm' : 'text-sol-base03'}`}>
                {item.text}
              </span>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-2 p-5 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30 max-w-md text-center"
      >
        <p className="text-sm text-sol-base01">
          <span className="font-semibold text-sol-base03">Key insight:</span> Skills don't give superpowers &mdash;
          they save time, tokens, and manual guidance by encoding what you've already figured out.
        </p>
      </motion.div>
    </motion.div>
  )
}

export function SkillsSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-skills.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && <SkillsIntro key="intro" />}
          {subSlide === 1 && <SkillAnatomy key="anatomy" />}
          {subSlide === 2 && <SkillDemo key="demo" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
