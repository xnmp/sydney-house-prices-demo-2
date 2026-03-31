import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import { Wrench, Palette, ClipboardList, Bot, FolderOpen, GitBranch, Globe, Folder, Terminal, ArrowRight, Search, Radio } from 'lucide-react'

const categories = [
  { Icon: Wrench, title: 'Tool Preferences', example: 'Use uv for Python package management', color: 'text-sol-blue', bg: 'bg-sol-blue/10' },
  { Icon: Palette, title: 'Style Preferences', example: 'Use CBA light theme for web pages', color: 'text-sol-violet', bg: 'bg-sol-violet/10' },
  { Icon: ClipboardList, title: 'Procedural Instructions', example: 'Resolve data quality issues before modelling', color: 'text-sol-green', bg: 'bg-sol-green/10' },
  { Icon: Bot, title: 'Model & Methodology', example: 'Use LightGBM for ML models, k-fold CV', color: 'text-sol-orange', bg: 'bg-sol-orange/10' },
  { Icon: FolderOpen, title: 'Project Context', example: 'Data is in /data, reports go to /reports', color: 'text-sol-cyan', bg: 'bg-sol-cyan/10' },
  { Icon: GitBranch, title: 'Git Workflow', example: 'Commit after every meaningful change', color: 'text-cba-gold', bg: 'bg-cba-yellow/10' },
]

function CategoriesOverview() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-5xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">
        Anatomy of a Great <span className="font-mono text-sol-violet">CLAUDE.md</span>
      </h2>
      <div className="grid grid-cols-3 gap-4 w-full">
        {categories.map((cat, i) => {
          const Icon = cat.Icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`p-5 rounded-xl border border-sol-base2 bg-white/70 transition-all hover:shadow-md hover:-translate-y-0.5`}
            >
              <div className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${cat.color}`} />
              </div>
              <h3 className="font-semibold text-sol-base03 mb-1">{cat.title}</h3>
              <p className="text-sm text-sol-base01 font-mono">{cat.example}</p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

function ProjectContext() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => setStep(2), 5000),
      setTimeout(() => setStep(3), 9000),
      setTimeout(() => setStep(4), 13000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const explorationSteps = [
    { icon: Search, text: 'Claude explores your codebase...', color: 'text-sol-blue' },
    { icon: FolderOpen, text: 'Reads directories, understands structure...', color: 'text-sol-cyan' },
    { icon: ClipboardList, text: 'Parses configs, dependencies...', color: 'text-sol-green' },
    { icon: Terminal, text: 'This takes 2 or more minutes on large projects', color: 'text-sol-orange' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">Project Context in CLAUDE.md</h2>

      <div className="flex gap-6 w-full">
        {/* The problem - animated exploration */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 p-6 rounded-2xl bg-white/80 border border-sol-red/20 shadow-lg"
        >
          <h3 className="font-semibold text-sol-red mb-4 flex items-center gap-2">
            <Search className="w-4 h-4" />
            Without project context
          </h3>
          <div className="space-y-3">
            {explorationSteps.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: step > i ? 1 : 0.2, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <Icon className={`w-4 h-4 shrink-0 ${step > i ? s.color : 'text-sol-base1'}`} />
                  <span className={step > i ? 'text-sol-base03' : 'text-sol-base1'}>{s.text}</span>
                </motion.div>
              )
            })}
          </div>
          <motion.div
            animate={{ opacity: step >= 4 ? 1 : 0 }}
            className="mt-4 p-3 rounded-lg bg-sol-red/10 border border-sol-red/20 text-sm text-sol-red"
          >
            Uses lots of tokens + time every session!
          </motion.div>
        </motion.div>

        {/* The solution - only appears after the left animation completes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: step >= 4 ? 1 : 0, x: step >= 4 ? 0 : 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 p-6 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow"
        >
          <h3 className="font-semibold text-sol-green mb-4 flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            With project context
          </h3>
          <div className="rounded-xl bg-sol-base2 border border-sol-base1/20 p-4 font-mono text-sm text-sol-base01 mb-4">
            <div className="text-sol-green font-semibold">## Project Structure</div>
            <div className="mt-1">Data lives in <span className="text-sol-cyan">/data</span></div>
            <div>Reports in <span className="text-sol-cyan">/reports</span></div>
            <div>Models in <span className="text-sol-cyan">/models</span></div>
            <div className="mt-2 text-sol-green font-semibold">## Stack</div>
            <div>Python 3.12 + uv</div>
            <div>LightGBM for ML</div>
          </div>
          <p className="text-sm text-sol-base01">
            Claude starts fast &mdash; no exploration needed.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function InitCommand() {
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t1 = setTimeout(() => setRunning(true), 800)
    const t2 = setTimeout(() => { setRunning(false); setDone(true) }, 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-3xl">
      <h2 className="text-4xl font-bold text-sol-base03">
        The <span className="font-mono text-sol-violet">/init</span> Command
      </h2>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full p-8 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow"
      >
        <p className="text-lg text-sol-base03 mb-4">
          Claude explores your codebase and auto-generates project context.
        </p>
        <div className="font-mono text-sm rounded-lg p-4 bg-sol-base2 border border-sol-base1/20 text-sol-base01">
          <div>
            <span className="text-sol-violet font-bold">{'>'}</span>
            <span className="text-sol-base03 font-medium"> /init</span>
          </div>
          {running && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-sol-yellow"
            >
              <span className="inline-block animate-spin mr-1">{'\u280B'}</span>
              Exploring project structure...
            </motion.div>
          )}
          {done && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-sol-green"
            >
              {'\u2713'} Updated CLAUDE.md with project context
            </motion.div>
          )}
        </div>
      </motion.div>
      <div className="flex items-center gap-4">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="text-sol-base01 text-center">
          Saves you from manually documenting everything.<br />
          Startup time for future sessions drops dramatically.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="shrink-0 px-3 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-xs font-semibold flex items-center gap-1">
          <Radio className="w-3 h-3" />DEMO
        </motion.div>
      </div>
    </motion.div>
  )
}

function GlobalAndScoped() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">Global &amp; Scoped Rules</h2>
      <div className="grid grid-cols-2 gap-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-sol-blue" />
            <h3 className="text-lg font-semibold text-sol-base03">Global CLAUDE.md</h3>
          </div>
          <div className="font-mono text-xs rounded-lg p-4 mb-3 bg-sol-base2 text-sol-base01 border border-sol-base1/20">
            <div className="text-sol-base00">~/.claude/CLAUDE.md</div>
            <div className="mt-2">Applied to <span className="text-sol-yellow font-semibold">every project</span></div>
          </div>
          <p className="text-sm text-sol-base01">Personal preferences that apply everywhere &mdash; coding style, tone, tools.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow"
        >
          <div className="flex items-center gap-2 mb-4">
            <Folder className="w-5 h-5 text-cba-gold" />
            <h3 className="text-lg font-semibold text-sol-base03">Scoped Rules</h3>
          </div>
          <div className="font-mono text-[10px] rounded-lg p-3 mb-3 bg-sol-base2 text-sol-base01 border border-cba-yellow/20 whitespace-pre leading-relaxed">
            <div className="text-sol-base1">---</div>
            <div><span className="text-sol-yellow">paths</span><span className="text-sol-base1">:</span></div>
            <div>  - <span className="text-sol-cyan">"**/*.py"</span></div>
            <div>  - <span className="text-sol-cyan">"**/pyproject.toml"</span></div>
            <div>  - <span className="text-sol-cyan">"**/requirements*.txt"</span></div>
            <div className="text-sol-base1">---</div>
            <div className="mt-1">Use uv as the package manager.</div>
            <div>Do not use pip, pipenv, or poetry.</div>
            <div>Use pyrefly for type checking.</div>
          </div>
          <p className="text-sm text-sol-base01">Activates only when matched file patterns are touched.</p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function AnatomySlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-anatomy.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && <CategoriesOverview key="categories" />}
          {subSlide === 1 && <ProjectContext key="project" />}
          {subSlide === 2 && <InitCommand key="init" />}
          {subSlide === 3 && <GlobalAndScoped key="scoped" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
