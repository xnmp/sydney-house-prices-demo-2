import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

const categories = [
  {
    icon: '🔧',
    title: 'Tool Preferences',
    example: 'Use uv for Python package management',
    color: 'border-sol-blue/30 bg-sol-blue/5',
  },
  {
    icon: '🎨',
    title: 'Style Preferences',
    example: 'Use CBA light theme for web pages',
    color: 'border-sol-violet/30 bg-sol-violet/5',
  },
  {
    icon: '📋',
    title: 'Procedural Instructions',
    example: 'Resolve data quality issues before modelling',
    color: 'border-sol-green/30 bg-sol-green/5',
  },
  {
    icon: '🤖',
    title: 'Model & Methodology',
    example: 'Use LightGBM for ML models, k-fold CV',
    color: 'border-sol-orange/30 bg-sol-orange/5',
  },
  {
    icon: '🗂️',
    title: 'Project Context',
    example: 'Data is in /data, reports go to /reports',
    color: 'border-sol-cyan/30 bg-sol-cyan/5',
  },
  {
    icon: '🔄',
    title: 'Git Workflow',
    example: 'Commit after every meaningful change',
    color: 'border-cba-yellow/30 bg-cba-yellow/5',
  },
]

function CategoriesOverview() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-5xl w-full"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Anatomy of a Great <span className="font-mono text-sol-violet">Claude.md</span>
      </h2>

      <div className="grid grid-cols-3 gap-4 w-full">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
            className={`p-5 rounded-xl border ${cat.color} transition-all hover:shadow-md`}
          >
            <div className="text-2xl mb-2">{cat.icon}</div>
            <h3 className="font-semibold text-sol-base03 mb-1">{cat.title}</h3>
            <p className="text-sm text-sol-base01 font-mono">{cat.example}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function ProjectContext() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-3xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Project Context in Claude.md
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full rounded-2xl overflow-hidden border border-sol-base2 shadow-lg"
      >
        <div className="bg-sol-base03 p-5">
          <div className="text-sol-base1 font-mono text-sm leading-relaxed">
            <div className="text-sol-base01"># Problem</div>
            <div className="text-sol-base0 mt-1 mb-3">First question → Claude reads your whole codebase</div>
            <div className="text-sol-base0">This can take <span className="text-sol-yellow">~5 minutes</span> on large projects</div>
            <div className="text-sol-base0">Uses lots of <span className="text-sol-yellow">tokens</span></div>
            <div className="text-sol-base0 mt-3 mb-1"># Solution</div>
            <div className="text-sol-base0">Include project context so Claude doesn't have to explore</div>
            <div className="text-sol-green mt-3">## Project Structure</div>
            <div className="text-sol-base0">Data lives in <span className="text-sol-cyan">/data</span></div>
            <div className="text-sol-base0">Reports in <span className="text-sol-cyan">/reports</span></div>
            <div className="text-sol-base0">Models in <span className="text-sol-cyan">/models</span></div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function InitCommand() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-3xl"
    >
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
          Claude explores your entire codebase and auto-generates project context for <code className="text-sol-violet">Claude.md</code>.
        </p>
        <div className="font-mono text-sm bg-sol-base03 text-sol-base1 rounded-lg p-4">
          <span className="text-sol-violet font-bold">{'>'}</span>
          <span className="text-sol-base3"> /init</span>
          <div className="mt-2 text-sol-cyan">⠋ Exploring project structure...</div>
          <div className="text-sol-green mt-1">✓ Updated CLAUDE.md with project context</div>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-sol-base01 text-center"
      >
        Saves you from manually documenting everything.
        <br />Startup time for future sessions drops dramatically.
      </motion.p>
    </motion.div>
  )
}

function GlobalAndScoped() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-4xl w-full"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Global & Scoped Rules
      </h2>

      <div className="grid grid-cols-2 gap-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🌐</span>
            <h3 className="text-lg font-semibold text-sol-base03">Global Claude.md</h3>
          </div>
          <div className="font-mono text-xs bg-sol-base03 text-sol-base1 rounded-lg p-4 mb-3">
            <div className="text-sol-base01">~/.claude/CLAUDE.md</div>
            <div className="mt-2 text-sol-base0">Applied to <span className="text-sol-yellow">every project</span></div>
          </div>
          <p className="text-sm text-sol-base01">
            Personal preferences that apply everywhere — coding style, tone, tools.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📁</span>
            <h3 className="text-lg font-semibold text-sol-base03">Scoped Rules</h3>
          </div>
          <div className="font-mono text-xs bg-sol-base03 text-sol-base1 rounded-lg p-4 mb-3">
            <div className="text-sol-base01">.claude/rules/uv.md</div>
            <div className="mt-2 text-sol-base0">Activated <span className="text-sol-cyan">conditionally</span></div>
          </div>
          <p className="text-sm text-sol-base01">
            Context-specific rules that activate only when relevant files/patterns are matched.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function AnatomySlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && <CategoriesOverview key="categories" />}
        {subSlide === 1 && <ProjectContext key="project" />}
        {subSlide === 2 && <InitCommand key="init" />}
        {subSlide === 3 && <GlobalAndScoped key="scoped" />}
      </AnimatePresence>
    </div>
  )
}
