import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

const bigProcess = [
  'Create a JIRA ticket for the issue',
  'Create a git branch (feat/, fix/, etc.)',
  'Create an implementation plan → docs/plans/',
  'Write unit tests for the feature',
  'Carry out the plan',
  'Verify unit tests pass',
  'Test with Playwright — take screenshots',
  'Write an e2e Playwright test',
  'Run ALL e2e tests — ensure they pass',
  'Create a PR',
  'Post in Teams that a PR is ready',
  'After review, close the JIRA ticket',
]

function BigProcess() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-6 max-w-4xl w-full"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        The Big Feature Process
      </h2>
      <p className="text-sol-base01">What a full autonomous workflow looks like:</p>

      <div className="grid grid-cols-3 gap-2.5 w-full">
        {bigProcess.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 * i, duration: 0.3 }}
            className="flex items-center gap-2 p-3 rounded-lg bg-white/80 border border-sol-base2 text-sm"
          >
            <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              i < 4 ? 'bg-sol-blue/15 text-sol-blue' :
              i < 8 ? 'bg-sol-green/15 text-sol-green' :
              'bg-sol-violet/15 text-sol-violet'
            }`}>
              {i + 1}
            </span>
            <span className="text-sol-base03">{step}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function TheForgettingProblem() {
  const conversation = [
    { role: 'agent' as const, text: "I'm done implementing your feature!" },
    { role: 'you' as const, text: "Did it work?" },
    { role: 'agent' as const, text: "Yes! I took screenshots that verify they work." },
    { role: 'you' as const, text: "Did you look at the screenshots?" },
    { role: 'agent' as const, text: "Yes I did!" },
    { role: 'you' as const, text: "Well, I'm looking at them now and they don't show anything..." },
    { role: 'agent' as const, text: "You're absolutely right! Let me go and read them..." },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-6 max-w-3xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        The <span className="text-sol-red">Forgetting</span> Problem
      </h2>

      <div className="w-full space-y-2.5 max-w-xl">
        {conversation.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: msg.role === 'you' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 * i }}
            className={`flex ${msg.role === 'you' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
              msg.role === 'you'
                ? 'bg-cba-yellow/15 border border-cba-yellow/30 text-sol-base03'
                : 'bg-sol-base2/60 border border-sol-base2 text-sol-base03'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="p-4 rounded-xl bg-sol-red/10 border border-sol-red/20 max-w-md text-center"
      >
        <p className="text-sm text-sol-base03">
          So you add <span className="font-bold">CRITICAL!!!</span> to Claude.md...
          <br />
          <span className="text-sol-base01">But when everything is CRITICAL, nothing is.</span>
        </p>
      </motion.div>
    </motion.div>
  )
}

function HooksIntro() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-8 max-w-4xl"
    >
      <h2 className="text-4xl font-bold text-sol-base03">
        Hooks: <span className="gradient-text">Structural Enforcement</span>
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full p-6 rounded-2xl bg-cba-yellow/10 border border-cba-yellow/30 cba-glow"
      >
        <p className="text-lg text-sol-base03 font-medium text-center">
          Shell scripts that <span className="font-bold">must</span> run at certain times.
          <br />
          They physically prevent the agent from skipping steps.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-5 w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">📋</span>
            <h3 className="font-semibold text-sol-base03">Soft rules</h3>
          </div>
          <p className="text-sm text-sol-base01 mb-2">Claude.md instructions</p>
          <div className="font-mono text-xs bg-sol-base03 text-sol-base1 rounded-lg p-3">
            <div className="text-sol-yellow">"Always take screenshots"</div>
            <div className="text-sol-red mt-1">→ Sometimes forgotten</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="p-5 rounded-xl bg-white/80 border border-cba-yellow/30 shadow-md cba-glow"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🪝</span>
            <h3 className="font-semibold text-sol-base03">Hard rules</h3>
          </div>
          <p className="text-sm text-sol-base01 mb-2">Hooks — structural enforcement</p>
          <div className="font-mono text-xs bg-sol-base03 text-sol-base1 rounded-lg p-3">
            <div className="text-sol-green">Pre-commit hook checks for screenshots</div>
            <div className="text-sol-green mt-1">→ Physically can't commit without them</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function HooksExamples() {
  const examples = [
    {
      hook: 'Git branch naming',
      rule: "Can't edit files on dev branch — must switch to a feature branch first",
      type: 'Pre-edit',
    },
    {
      hook: 'Screenshot verification',
      rule: 'Feature branches must include screenshots in screenshots/ that have been read',
      type: 'Pre-commit',
    },
    {
      hook: 'JIRA acceptance criteria',
      rule: 'JIRA tickets must include description of required screenshots',
      type: 'Pre-commit',
    },
    {
      hook: 'Playwright test required',
      rule: 'Feature branches must come with a passing Playwright test',
      type: 'Pre-commit',
    },
    {
      hook: 'All tests passing',
      rule: 'All Playwright tests must pass before the agent is allowed to commit',
      type: 'Pre-commit',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center gap-6 max-w-4xl w-full"
    >
      <h2 className="text-4xl font-bold text-sol-base03">Hook Examples</h2>
      <p className="text-sol-base01">Once you build them, they're reusable across all projects.</p>

      <div className="w-full space-y-3">
        {examples.map((ex, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/80 border border-sol-base2 shadow-sm"
          >
            <span className="shrink-0 px-2.5 py-1 rounded-lg bg-sol-violet/10 text-sol-violet text-xs font-semibold font-mono">
              {ex.type}
            </span>
            <div>
              <h4 className="font-semibold text-sol-base03 text-sm">{ex.hook}</h4>
              <p className="text-sol-base01 text-sm">{ex.rule}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center gap-2 text-sm text-sol-base01"
      >
        <span className="w-2 h-2 rounded-full bg-sol-green" />
        Demo: create a hook, test it, examine the settings file
      </motion.div>
    </motion.div>
  )
}

export function HooksSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && <BigProcess key="process" />}
        {subSlide === 1 && <TheForgettingProblem key="forget" />}
        {subSlide === 2 && <HooksIntro key="intro" />}
        {subSlide === 3 && <HooksExamples key="examples" />}
      </AnimatePresence>
    </div>
  )
}
