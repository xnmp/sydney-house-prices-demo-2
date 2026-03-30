import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

function TheProblem() {
  const loop = [
    { icon: '🤖', text: 'Agent builds feature', color: 'bg-sol-blue/10 border-sol-blue/30' },
    { icon: '👀', text: 'You open browser — it looks wrong', color: 'bg-sol-orange/10 border-sol-orange/30' },
    { icon: '📋', text: 'Copy console errors', color: 'bg-sol-red/10 border-sol-red/30' },
    { icon: '💬', text: 'Paste back to agent: "please fix"', color: 'bg-sol-violet/10 border-sol-violet/30' },
    { icon: '🔄', text: 'Repeat...', color: 'bg-sol-base2 border-sol-base01/30' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-3xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        The Manual Feedback Loop
      </h2>
      <p className="text-sol-base01 text-lg text-center">
        Sound familiar? You're the bridge between the agent and reality.
      </p>

      <div className="relative flex flex-col gap-3 w-full max-w-md">
        {loop.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            className={`flex items-center gap-3 p-3 rounded-xl border ${step.color}`}
          >
            <span className="text-2xl">{step.icon}</span>
            <span className="text-sol-base03 font-medium">{step.text}</span>
          </motion.div>
        ))}

        {/* Loop arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute -right-12 top-8 bottom-8 w-8 flex flex-col items-center justify-center"
        >
          <div className="w-0.5 h-full bg-sol-red/40 rounded" />
          <div className="absolute -bottom-1 text-sol-red text-lg">↑</div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function BuildBridges() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-4xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Build <span className="gradient-text">Bridges</span>, Not Band-aids
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full p-6 rounded-2xl bg-cba-yellow/10 border border-cba-yellow/30 cba-glow"
      >
        <p className="text-lg text-sol-base03 font-medium text-center">
          Whatever you're repeatedly feeding to the agent,
          <br />
          <span className="text-cba-gold font-bold">give the agent a way to obtain that information itself.</span>
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 w-full">
        {[
          {
            problem: 'Pasting browser console output',
            bridge: 'Give it Playwright to read the browser',
            icon: '🌐',
          },
          {
            problem: 'Copying error logs',
            bridge: 'Tell it to capture logs to a file, then read them',
            icon: '📄',
          },
          {
            problem: 'Checking deployment status',
            bridge: 'Give it AWS CLI / Playwright for dashboards',
            icon: '☁️',
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.15 }}
            className="p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <div className="text-sm text-sol-red line-through mb-2">{item.problem}</div>
            <div className="text-sm text-sol-green font-medium">{item.bridge}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function ScreenshotBridge() {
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
        The Screenshot Bridge
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-2xl rounded-2xl overflow-hidden border border-sol-base2 shadow-lg"
      >
        <div className="bg-sol-base02 px-4 py-2 text-xs font-mono text-sol-base1">CLAUDE.md addition</div>
        <div className="bg-sol-base03 p-5 font-mono text-sm text-sol-base1 leading-relaxed">
          <div className="text-sol-green">## Verification</div>
          <div className="mt-1 text-sol-base0">After adding a new feature, take a screenshot</div>
          <div className="text-sol-base0">using Playwright to verify that it's working correctly.</div>
        </div>
      </motion.div>

      <div className="max-w-lg text-center space-y-3 text-sol-base01 mt-2">
        <p>
          <span className="font-semibold text-sol-base03">Demo:</span> Feed Claude a screenshot of the broken UI
        </p>
        <p>Then add the Playwright verification rule to Claude.md</p>
        <p>
          <span className="font-semibold text-sol-base03">Test:</span>
          <code className="ml-1 px-2 py-0.5 rounded bg-sol-base2 text-sol-violet text-sm">
            "add a button to toggle title bar light/dark"
          </code>
        </p>
      </div>
    </motion.div>
  )
}

function AutonomySlide() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-3xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Enough Bridges → <span className="gradient-text">Autonomy</span>
      </h2>

      <div className="w-full space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4 p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
        >
          <div className="shrink-0 w-12 h-12 rounded-xl bg-sol-green/10 flex items-center justify-center text-2xl">✅</div>
          <div>
            <h3 className="font-semibold text-sol-base03">Build enough bridges</h3>
            <p className="text-sm text-sol-base01">Agent can verify its own work without your help</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4 p-5 rounded-xl bg-white/80 border border-cba-yellow/30 shadow-md cba-glow"
        >
          <div className="shrink-0 w-12 h-12 rounded-xl bg-cba-yellow/15 flex items-center justify-center text-2xl">⚡</div>
          <div>
            <h3 className="font-semibold text-sol-base03">Dangerously Skip Permissions</h3>
            <p className="text-sm text-sol-base01">
              Claude doesn't ask for approval — runs hours unattended.
              <span className="text-sol-orange ml-1">Name says it all.</span>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-center gap-4 p-5 rounded-xl bg-white/80 border border-sol-cyan/30 shadow-md"
        >
          <div className="shrink-0 w-12 h-12 rounded-xl bg-sol-cyan/10 flex items-center justify-center text-2xl">🔒</div>
          <div>
            <h3 className="font-semibold text-sol-base03">Run in a Sandbox</h3>
            <p className="text-sm text-sol-base01">
              Can only modify files inside the project directory — can't touch anything else.
              Latest models are good enough, but best practice is still sandboxing.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function BridgeSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && <TheProblem key="problem" />}
        {subSlide === 1 && <BuildBridges key="bridges" />}
        {subSlide === 2 && <ScreenshotBridge key="screenshot" />}
        {subSlide === 3 && <AutonomySlide key="autonomy" />}
      </AnimatePresence>
    </div>
  )
}
