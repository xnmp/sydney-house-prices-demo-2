import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import {
  Radio, ArrowRight, Eye, Clipboard, MessageSquare, RefreshCw,
  Globe, FileText, Cloud, Image, ShieldCheck, Lock, Coffee,
  AlertTriangle, MonitorSmartphone, Bot
} from 'lucide-react'

function ComplicatedIntro() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-3xl">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium">
        <Radio className="w-3.5 h-3.5 animate-pulse" />
        LIVE DEMO
      </div>
      <h2 className="text-4xl font-bold text-sol-base03">
        Now Let's Try Something <span className="gradient-text">More Complicated</span>...
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full rounded-xl bg-sol-base2 border border-sol-base1/20 p-5 font-mono text-sm text-sol-base01"
      >
        <div>
          <span className="text-sol-violet font-bold">{'>'}</span>
          <span className="text-sol-base03 font-medium"> Turn everything we've done into an interactive React app.</span>
        </div>
        <div className="mt-1">
          <span className="text-sol-base03 font-medium">  Make the app exemplary of modern UI aesthetics.</span>
        </div>
        <div className="mt-1">
          <span className="text-sol-base03 font-medium">  Include interactive elements, including a dropdown to</span>
        </div>
        <div>
          <span className="text-sol-base03 font-medium">  select which variable to stack the histogram by.</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="p-5 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30 max-w-lg text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          {/* Oven with embers */}
          <motion.div
            className="relative w-16 h-20"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200 }}
          >
            {/* Oven body */}
            <div className="absolute inset-0 top-6 rounded-lg bg-sol-base01/10 border-2 border-sol-base01/30" />
            {/* Oven window */}
            <div className="absolute left-2 right-2 top-7 bottom-6 rounded bg-cba-yellow/20 border border-cba-yellow/40 overflow-hidden">
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-t from-sol-orange/40 via-cba-yellow/30 to-transparent"
              />
            </div>
            {/* Oven handle */}
            <div className="absolute bottom-2 left-4 right-4 h-1 rounded-full bg-sol-base01/40" />

            {/* Ember particles floating upward */}
            {[
              { left: '20%', delay: 0, dur: 2.2, size: 'w-1.5 h-1.5' },
              { left: '50%', delay: 0.7, dur: 1.8, size: 'w-2 h-2' },
              { left: '70%', delay: 0.3, dur: 2.5, size: 'w-1 h-1' },
              { left: '35%', delay: 1.2, dur: 2.0, size: 'w-1.5 h-1.5' },
              { left: '60%', delay: 1.6, dur: 1.6, size: 'w-1 h-1' },
              { left: '80%', delay: 0.5, dur: 2.3, size: 'w-1.5 h-1.5' },
              { left: '10%', delay: 1.0, dur: 1.9, size: 'w-1 h-1' },
              { left: '45%', delay: 1.8, dur: 2.1, size: 'w-2 h-2' },
            ].map((ember, i) => (
              <motion.div
                key={i}
                className={`absolute ${ember.size} rounded-full`}
                style={{
                  left: ember.left,
                  bottom: '60%',
                  background: i % 3 === 0
                    ? 'radial-gradient(circle, #FFCC00, #cb4b16)'
                    : i % 3 === 1
                      ? 'radial-gradient(circle, #FFE066, #b58900)'
                      : 'radial-gradient(circle, #FF8C00, #dc322f)',
                  boxShadow: '0 0 4px rgba(255, 140, 0, 0.6)',
                }}
                animate={{
                  y: [0, -30 - i * 5, -50 - i * 4],
                  x: [0, (i % 2 === 0 ? 6 : -6), (i % 2 === 0 ? -3 : 4)],
                  opacity: [0, 0.9, 0],
                  scale: [0.5, 1, 0.3],
                }}
                transition={{
                  duration: ember.dur,
                  repeat: Infinity,
                  delay: ember.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </motion.div>
          <p className="text-sol-base03 font-medium text-lg">Let's put this in the oven...</p>
        </div>
        <p className="text-sm text-sol-base01">
          This is a big prompt. While it's running, let's talk about
          what happens when things go wrong.
        </p>
      </motion.div>
    </motion.div>
  )
}

function ManualFeedbackLoop() {
  const loop = [
    { Icon: Bot, text: 'Agent builds feature', color: 'bg-sol-blue/10 border-sol-blue/20', iconColor: 'text-sol-blue' },
    { Icon: Eye, text: 'You open browser \u2014 it looks wrong', color: 'bg-sol-orange/10 border-sol-orange/20', iconColor: 'text-sol-orange' },
    { Icon: Clipboard, text: 'Copy console errors', color: 'bg-sol-red/10 border-sol-red/20', iconColor: 'text-sol-red' },
    { Icon: MessageSquare, text: 'Paste back to agent: "please fix"', color: 'bg-sol-violet/10 border-sol-violet/20', iconColor: 'text-sol-violet' },
    { Icon: RefreshCw, text: 'Repeat ad nauseam...', color: 'bg-sol-base2 border-sol-base01/20', iconColor: 'text-sol-base01' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl">
      <h2 className="text-4xl font-bold text-sol-base03">The Manual Feedback Loop</h2>
      <p className="text-sol-base01 text-lg">Sound familiar? You're the bridge between the agent and reality.</p>

      <div className="flex gap-8 items-start w-full">
        {/* Loop steps */}
        <div className="flex-1 relative flex flex-col gap-3">
          {loop.map((step, i) => {
            const Icon = step.Icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.12 }}
                className={`flex items-center gap-3 p-3.5 rounded-xl border ${step.color}`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${step.iconColor}`} />
                <span className="text-sol-base03 font-medium">{step.text}</span>
              </motion.div>
            )
          })}
          {/* Loop arrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute -right-6 top-4 bottom-4 flex flex-col items-center justify-center"
          >
            <div className="w-0.5 h-full bg-sol-red/30 rounded" />
            <RefreshCw className="absolute -bottom-2 w-4 h-4 text-sol-red" />
          </motion.div>
        </div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="w-64 shrink-0"
        >
          <img
            src="/images/slide-bridges-manual.png"
            alt=""
            className="w-full rounded-2xl border border-sol-base2 shadow-lg"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        </motion.div>
      </div>

      {/* Screenshot example */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="w-full p-4 rounded-xl bg-white/80 border border-sol-base2 shadow-sm"
      >
        <div className="flex items-center gap-3 text-sm text-sol-base01">
          <Image className="w-4 h-4 text-sol-violet shrink-0" />
          <span>Or feed it a screenshot: <code className="px-2 py-0.5 rounded bg-sol-base2 text-sol-violet border border-sol-base1/20">"It looks wrong! Here's /tmp/screenshot_xyz.png \u2014 please fix"</code></span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function BuildBridges() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-4xl">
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
          Whatever you're repeatedly feeding to the agent,<br />
          <span className="text-cba-gold font-bold">give the agent a way to obtain that information itself.</span>
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 w-full">
        {[
          { Icon: Globe, problem: 'Pasting browser console', bridge: 'Give it Playwright to read the browser', color: 'text-sol-blue' },
          { Icon: FileText, problem: 'Copying error logs', bridge: 'Capture logs to file, read them', color: 'text-sol-green' },
          { Icon: Cloud, problem: 'Checking deploy status', bridge: 'Give it AWS CLI / Playwright', color: 'text-sol-violet' },
        ].map((item, i) => {
          const Icon = item.Icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
            >
              <Icon className={`w-8 h-8 ${item.color} mb-3`} />
              <div className="text-sm text-sol-red line-through mb-2">{item.problem}</div>
              <div className="text-sm text-sol-green font-medium flex items-start gap-1">
                <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                {item.bridge}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Illustration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex items-center gap-4"
      >
        <img
          src="/images/outline-bridges.png"
          alt=""
          className="w-32 h-32 rounded-xl object-cover border border-sol-base2"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <div className="text-sm text-sol-base01 max-w-xs">
          <MonitorSmartphone className="w-4 h-4 inline mr-1" />
          Demo: Add Playwright screenshot verification to CLAUDE.md
        </div>
      </motion.div>
    </motion.div>
  )
}

function ScreenshotBridge() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-3xl">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium">
        <Radio className="w-3.5 h-3.5 animate-pulse" />
        LIVE DEMO
      </div>
      <h2 className="text-4xl font-bold text-sol-base03">The Screenshot Bridge</h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full rounded-xl border border-sol-base1/20 overflow-hidden shadow-lg"
      >
        <div className="bg-sol-base3 px-4 py-2 text-xs font-mono text-sol-base01 border-b border-sol-base1/20">CLAUDE.md addition</div>
        <div className="bg-sol-base2 p-5 font-mono text-sm text-sol-base01">
          <div className="text-sol-green font-semibold">## Verification</div>
          <div className="mt-1">After adding a new feature, take a screenshot</div>
          <div>using Playwright to verify that it's working correctly.</div>
        </div>
      </motion.div>

      <div className="max-w-lg space-y-3 text-sol-base01 mt-2">
        <p className="flex items-start gap-2">
          <Image className="w-4 h-4 mt-1 text-sol-violet shrink-0" />
          <span><strong className="text-sol-base03">Demo:</strong> Feed Claude a screenshot of the broken UI</span>
        </p>
        <p className="flex items-start gap-2">
          <ArrowRight className="w-4 h-4 mt-1 text-sol-green shrink-0" />
          <span>Then add the Playwright verification rule to CLAUDE.md</span>
        </p>
        <p className="flex items-start gap-2">
          <MonitorSmartphone className="w-4 h-4 mt-1 text-sol-blue shrink-0" />
          <span><strong className="text-sol-base03">Test:</strong> <code className="px-2 py-0.5 rounded bg-sol-base2 text-sol-violet text-sm border border-sol-base1/20">"add a button to toggle title bar light/dark"</code></span>
        </p>
      </div>
    </motion.div>
  )
}

function AutonomySlide() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6 max-w-4xl">
      <h2 className="text-4xl font-bold text-sol-base03">
        Enough Bridges {'\u2192'} <span className="gradient-text">Autonomy</span>
      </h2>

      <div className="flex gap-6 w-full">
        <div className="flex-1 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 p-5 rounded-xl bg-white/80 border border-sol-base2 shadow-md"
          >
            <div className="shrink-0 w-12 h-12 rounded-xl bg-sol-green/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-sol-green" />
            </div>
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
            <div className="shrink-0 w-12 h-12 rounded-xl bg-cba-yellow/15 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-cba-gold" />
            </div>
            <div>
              <h3 className="font-semibold text-sol-base03">Dangerously Skip Permissions</h3>
              <p className="text-sm text-sol-base01">
                Claude runs hours unattended. <span className="text-sol-orange">Name says it all.</span>
              </p>
            </div>
            {/* Demo badge */}
            <div className="ml-auto shrink-0 px-3 py-1 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-xs font-semibold flex items-center gap-1">
              <Radio className="w-3 h-3" />
              DEMO
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-4 p-5 rounded-xl bg-white/80 border border-sol-cyan/30 shadow-md"
          >
            <div className="shrink-0 w-12 h-12 rounded-xl bg-sol-cyan/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-sol-cyan" />
            </div>
            <div>
              <h3 className="font-semibold text-sol-base03">Run in a Sandbox</h3>
              <p className="text-sm text-sol-base01">
                Can only modify files inside the project directory.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Autonomy illustration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="w-56 shrink-0 flex flex-col gap-4"
        >
          <img
            src="/images/slide-bridges-auto.png"
            alt=""
            className="w-full rounded-2xl border border-sol-base2 shadow-lg"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
          <div className="p-3 rounded-xl bg-sol-green/10 border border-sol-green/20 text-center">
            <Coffee className="w-5 h-5 text-sol-green mx-auto mb-1" />
            <p className="text-xs text-sol-green font-medium">Go get a coffee</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function BridgeSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-bridges.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && <ComplicatedIntro key="intro" />}
          {subSlide === 1 && <ManualFeedbackLoop key="loop" />}
          {subSlide === 2 && <BuildBridges key="bridges" />}
          {subSlide === 3 && <ScreenshotBridge key="screenshot" />}
          {subSlide === 4 && <AutonomySlide key="autonomy" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
