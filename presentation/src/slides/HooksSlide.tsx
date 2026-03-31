import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import {
  Radio, GitBranch, FileText, CheckSquare, TestTube, Image,
  Camera, Send, MessageSquare, TicketCheck, Shield, XCircle,
  AlertTriangle, Anchor, ArrowRight, ClipboardList
} from 'lucide-react'

const processSteps = [
  { Icon: TicketCheck, text: 'Create a JIRA ticket', phase: 'plan' },
  { Icon: GitBranch, text: 'Create git branch (feat/, fix/)', phase: 'plan' },
  { Icon: ClipboardList, text: 'Create implementation plan', phase: 'plan' },
  { Icon: TestTube, text: 'Write unit tests', phase: 'build' },
  { Icon: FileText, text: 'Carry out the plan', phase: 'build' },
  { Icon: CheckSquare, text: 'Verify unit tests pass', phase: 'build' },
  { Icon: Camera, text: 'Test with Playwright + screenshots', phase: 'verify' },
  { Icon: TestTube, text: 'Write e2e Playwright test', phase: 'verify' },
  { Icon: CheckSquare, text: 'Run ALL e2e tests', phase: 'verify' },
  { Icon: Send, text: 'Create a PR', phase: 'ship' },
  { Icon: MessageSquare, text: 'Post in Teams for review', phase: 'ship' },
  { Icon: TicketCheck, text: 'Close the JIRA ticket', phase: 'ship' },
]

const phaseColors: Record<string, { bg: string; text: string; border: string }> = {
  plan: { bg: 'bg-sol-blue/10', text: 'text-sol-blue', border: 'border-sol-blue/20' },
  build: { bg: 'bg-sol-green/10', text: 'text-sol-green', border: 'border-sol-green/20' },
  verify: { bg: 'bg-sol-orange/10', text: 'text-sol-orange', border: 'border-sol-orange/20' },
  ship: { bg: 'bg-sol-violet/10', text: 'text-sol-violet', border: 'border-sol-violet/20' },
}

function BigProcess() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-5xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">The Big Feature Process</h2>
      <p className="text-sol-base01">What a full autonomous workflow looks like:</p>

      <div className="grid grid-cols-4 gap-2.5 w-full">
        {processSteps.map((step, i) => {
          const Icon = step.Icon
          const colors = phaseColors[step.phase]
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i }}
              className={`flex items-center gap-2 p-3 rounded-lg border ${colors.bg} ${colors.border}`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${colors.text}`} />
              <span className="text-sol-base03 text-sm">{step.text}</span>
            </motion.div>
          )
        })}
      </div>

      {/* Phase legend */}
      <div className="flex gap-4 text-xs text-sol-base01">
        {Object.entries(phaseColors).map(([phase, colors]) => (
          <span key={phase} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${colors.bg} border ${colors.border}`} />
            {phase}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

function ForgettingProblem() {
  const conversation = [
    { role: 'agent' as const, text: "I'm done implementing your feature!" },
    { role: 'you' as const, text: 'Did it work?' },
    { role: 'agent' as const, text: 'Yes! I took screenshots that verify they work.' },
    { role: 'you' as const, text: 'Did you look at the screenshots?' },
    { role: 'agent' as const, text: 'Yes I did!' },
    { role: 'you' as const, text: "Well, I'm looking at them now and they're blank..." },
    { role: 'agent' as const, text: "You're absolutely right! Let me go read them..." },
  ]

  // CLAUDE.md with escalating CRITICAL markers
  const [criticalCount, setCriticalCount] = useState(0)
  useEffect(() => {
    const timers = [
      setTimeout(() => setCriticalCount(1), 2500),
      setTimeout(() => setCriticalCount(2), 3200),
      setTimeout(() => setCriticalCount(3), 3900),
      setTimeout(() => setCriticalCount(4), 4600),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const criticalLines = [
    '**ALWAYS** read screenshots after taking them!',
    '**CRITICAL**: Verify screenshots show actual content!',
    '**IMPORTANT!!!** Do NOT skip screenshot verification!',
    '**ALWAYS DO THIS** - CHECK YOUR WORK!!!!!',
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl w-full">
      <h2 className="text-4xl font-bold text-sol-base03">
        The <span className="text-sol-red">Forgetting</span> Problem
      </h2>

      <div className="flex gap-6 w-full">
        {/* Chat conversation */}
        <div className="flex-1 space-y-2 max-w-md">
          {conversation.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === 'you' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 * i }}
              className={`flex ${msg.role === 'you' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.role === 'you'
                  ? 'bg-cba-yellow/15 border border-cba-yellow/30 text-sol-base03'
                  : 'bg-sol-base2/80 border border-sol-base2 text-sol-base03'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CLAUDE.md with growing CRITICAL markers */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="w-72 shrink-0"
        >
          <div className="rounded-xl border border-sol-base1/20 overflow-hidden">
            <div className="bg-sol-base3 px-3 py-1.5 text-xs font-mono text-sol-base01 border-b border-sol-base1/20">
              CLAUDE.md
            </div>
            <div className="bg-sol-base2 p-3 font-mono text-xs text-sol-base01 space-y-1.5 min-h-[160px]">
              <div className="text-sol-green">## Instructions</div>
              <div>Commit after changes.</div>
              <div>Use LightGBM.</div>
              {criticalLines.slice(0, criticalCount).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, backgroundColor: 'rgba(220,50,47,0.3)' }}
                  animate={{ opacity: 1, backgroundColor: 'rgba(220,50,47,0)' }}
                  transition={{ duration: 1 }}
                  className="text-sol-red font-bold"
                >
                  {line}
                </motion.div>
              ))}
            </div>
          </div>
          {criticalCount >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 p-3 rounded-lg bg-sol-red/10 border border-sol-red/20 text-xs text-sol-red text-center"
            >
              <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />
              When everything is CRITICAL, nothing is.
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

function HooksIntro() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-4xl">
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
          Shell scripts that <span className="font-bold">must</span> run at certain times.<br />
          They physically prevent the agent from skipping steps.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-5 w-full">
        {/* Soft rules */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
        >
          <div className="flex items-center gap-2 mb-3">
            <ClipboardList className="w-5 h-5 text-sol-base01" />
            <h3 className="font-semibold text-sol-base03">Soft rules</h3>
          </div>
          <p className="text-sm text-sol-base01 mb-2">CLAUDE.md instructions</p>
          <div className="font-mono text-xs rounded-lg p-3 bg-sol-base2 border border-sol-base1/20 text-sol-base01">
            <div className="text-sol-yellow">"Always take screenshots"</div>
            <div className="text-sol-red mt-1 flex items-center gap-1">
              <XCircle className="w-3 h-3" /> Sometimes forgotten
            </div>
          </div>
        </motion.div>

        {/* Hard rules */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="p-5 rounded-xl bg-white/80 border border-cba-yellow/30 shadow-md cba-glow"
        >
          <div className="flex items-center gap-2 mb-3">
            <Anchor className="w-5 h-5 text-cba-gold" />
            <h3 className="font-semibold text-sol-base03">Hard rules</h3>
          </div>
          <p className="text-sm text-sol-base01 mb-2">Hooks &mdash; structural enforcement</p>
          <div className="font-mono text-xs rounded-lg p-3 bg-sol-base2 border border-cba-yellow/20 text-sol-base01">
            <div className="text-sol-green">Pre-commit hook checks for screenshots</div>
            <div className="text-sol-green mt-1 flex items-center gap-1">
              <Shield className="w-3 h-3" /> Physically can't skip
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hook blocking visualization */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="w-full rounded-xl overflow-hidden border border-sol-red/20 shadow-lg"
      >
        <div className="bg-sol-base3 px-4 py-2 text-xs font-mono text-sol-base01 border-b border-sol-base1/20 flex items-center gap-2">
          <XCircle className="w-3 h-3 text-sol-red" />
          Hook blocked an action
        </div>
        <div className="bg-sol-base2 p-4 font-mono text-sm text-sol-base01">
          <div><span className="text-sol-violet font-bold">{'>'}</span> <span className="text-sol-base03">git commit -m "Add new feature"</span></div>
          <div className="mt-2 text-sol-red flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Hook failed: No screenshots found in screenshots/ directory.</span>
          </div>
          <div className="text-sol-red flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Please take screenshots with Playwright before committing.</span>
          </div>
          <div className="mt-2 text-sol-base01">Commit aborted.</div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function HooksExamples() {
  const examples = [
    { hook: 'Git branch naming', rule: "Can't edit files on dev branch \u2014 must switch to feature branch first", type: 'Pre-edit', demo: true },
    { hook: 'Screenshot verification', rule: 'Feature branches must include screenshots that have been read by the agent', type: 'Pre-merge', demo: false },
    { hook: 'JIRA acceptance criteria', rule: 'Tickets must include description of required screenshots', type: 'Atlassian CLI', demo: false },
    { hook: 'Playwright test required', rule: 'Feature branches must come with a passing Playwright test', type: 'Pre-merge', demo: false },
    { hook: 'All tests passing', rule: 'All Playwright tests must pass before the branch is allowed to merge', type: 'Pre-merge', demo: false },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl w-full">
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
            <span className="shrink-0 px-2.5 py-1 rounded-lg bg-sol-violet/10 text-sol-violet text-xs font-semibold font-mono border border-sol-violet/20">
              {ex.type}
            </span>
            <div className="flex-1">
              <h4 className="font-semibold text-sol-base03 text-sm">{ex.hook}</h4>
              <p className="text-sol-base01 text-sm">{ex.rule}</p>
            </div>
            {ex.demo && (
              <div className="shrink-0 px-3 py-1 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-xs font-semibold flex items-center gap-1">
                <Radio className="w-3 h-3" />
                DEMO
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center gap-2 text-sm text-sol-base01"
      >
        <ArrowRight className="w-3.5 h-3.5 text-sol-green" />
        Usually takes a few rounds of testing, but once built, they're reusable forever
      </motion.div>
    </motion.div>
  )
}

export function HooksSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-hooks.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && <BigProcess key="process" />}
          {subSlide === 1 && <ForgettingProblem key="forget" />}
          {subSlide === 2 && <HooksIntro key="intro" />}
          {subSlide === 3 && <HooksExamples key="examples" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
