import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import { FileText, ArrowRight, RefreshCw, Radio } from 'lucide-react'

// Python syntax highlighting tokens
function PythonLine({ text }: { text: string }) {
  const highlighted = text
    .replace(/(def |return |if |else:|for |in |import )/g, '<kw>$1</kw>')
    .replace(/(#.*)/g, '<cm>$1</cm>')
    .replace(/(".*?"|'.*?')/g, '<st>$1</st>')
    .replace(/(\d+[\d_.]*)/g, '<nm>$1</nm>')
    .replace(/(format_price|price|p)/g, (m, _, offset, full) => {
      if (full[offset - 1] === '"' || full[offset - 1] === "'") return m
      return m
    })
  const parts = highlighted.split(/(<\/?(?:kw|cm|st|nm)>)/)
  let currentTag = ''
  const colorMap: Record<string, string> = {
    kw: 'text-sol-violet font-semibold',
    cm: 'text-sol-base1 italic',
    st: 'text-sol-cyan',
    nm: 'text-sol-magenta',
  }
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith('<') && !part.startsWith('</')) {
          currentTag = part.replace(/<|>/g, '')
          return null
        }
        if (part.startsWith('</')) {
          currentTag = ''
          return null
        }
        return <span key={i} className={currentTag ? colorMap[currentTag] : 'text-sol-base01'}>{part}</span>
      })}
    </span>
  )
}

function TypingLines({ lines, delay = 0 }: { lines: string[]; delay?: number }) {
  const [visible, setVisible] = useState(0)
  useEffect(() => {
    setVisible(0)
    const timers = lines.map((_, i) => setTimeout(() => setVisible(i + 1), delay + i * 350))
    return () => timers.forEach(clearTimeout)
  }, [lines, delay])
  return (
    <>
      {lines.slice(0, visible).map((line, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.12 }}>
          <PythonLine text={line} />
        </motion.div>
      ))}
      {visible < lines.length && <span className="cursor-blink text-sol-violet">|</span>}
    </>
  )
}

function DRYAnalogy() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-4xl">
      <h2 className="text-4xl font-bold text-sol-base03">The DRY Principle &mdash; for Prompts</h2>
      <div className="grid grid-cols-2 gap-8 w-full">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg">
          <div className="text-sm font-semibold text-sol-blue mb-3 uppercase tracking-wide">In Code</div>
          <div className="font-mono text-xs rounded-lg p-4 mb-4 bg-sol-base2 text-sol-base01 border border-sol-base1/20 leading-relaxed">
            <TypingLines delay={500} lines={[
              '# Before: repeated logic',
              'if price > 1_000_000:',
              '\u00A0\u00A0\u00A0\u00A0return "$" + str(price/1e6) + "M"',
              'if price > 1_000_000:',
              '\u00A0\u00A0\u00A0\u00A0return "$" + str(price/1e6) + "M"',
              '',
              '# After: extract a function',
              'def format_price(p):',
              '\u00A0\u00A0\u00A0\u00A0if p > 1_000_000:',
              '\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0return f"${p/1e6:.1f}M"',
              '\u00A0\u00A0\u00A0\u00A0return f"${p:,.0f}"',
            ]} />
          </div>
          <p className="text-sol-base01 text-sm">Repeated logic leads to a helper function.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-white/80 border border-cba-yellow/30 shadow-lg cba-glow">
          <div className="text-sm font-semibold text-cba-gold mb-3 uppercase tracking-wide">In Prompts</div>
          <div className="font-mono text-xs rounded-lg p-4 mb-4 bg-sol-base2 text-sol-base01 border border-cba-yellow/20 leading-relaxed">
            <TypingLines delay={1200} lines={[
              '# Before: repeated instruction',
              '> please git commit',
              '> please git commit',
              '> please git commit!',
              '',
              '# After: CLAUDE.md',
              'Commit after every meaningful change.',
            ]} />
          </div>
          <p className="text-sol-base01 text-sm">
            Repeated prompts? Add to <code className="text-sol-violet font-semibold">CLAUDE.md</code>.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function WhatIsClaudeMd() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-8 max-w-3xl">
      <h2 className="text-4xl font-bold text-sol-base03">
        What is <span className="font-mono text-sol-violet">CLAUDE.md</span>?
      </h2>
      <div className="flex gap-6 w-full">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="w-56 shrink-0">
          <div className="rounded-xl bg-sol-base2 border border-sol-base1/20 p-4 font-mono text-sm text-sol-base01">
            <div className="font-semibold text-sol-base03 mb-2">my-project/</div>
            {['CLAUDE.md', 'data/', 'src/', 'pyproject.toml'].map((name, i) => (
              <motion.div key={name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className={`ml-4 py-0.5 ${i === 0 ? 'text-sol-violet font-bold' : ''}`}>
                {i === 0 && <FileText className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />}
                {i > 0 && <span className="mr-1">  </span>}
                {name}
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="flex-1 p-6 rounded-2xl bg-white/80 border border-sol-base2 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cba-yellow to-cba-gold flex items-center justify-center">
              <FileText className="w-6 h-6 text-sol-base03" />
            </div>
            <p className="text-lg text-sol-base03 font-medium">Loaded at the start of <span className="font-bold">every session</span>.</p>
          </div>
          <ul className="space-y-2.5 text-sol-base01">
            {['Instructions persist across conversations', 'Lives in your project root \u2014 version controlled',
              'Changes require a session restart', 'The single most impactful config you can set'].map((item, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.12 }}
                className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-cba-yellow mt-1 shrink-0" />{item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
        className="w-full rounded-xl border border-sol-base1/20 overflow-hidden">
        <div className="bg-sol-base3 px-4 py-2 text-xs font-mono text-sol-base01 border-b border-sol-base1/20 flex items-center gap-2">
          <RefreshCw className="w-3 h-3" />CLAUDE.md
        </div>
        <div className="bg-sol-base2 p-4 font-mono text-sm text-sol-base01">
          <TypingLines delay={1500} lines={['# Project Instructions', '', 'Commit after every meaningful change.']} />
        </div>
      </motion.div>
    </motion.div>
  )
}

function DemoBackground() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sol-red/10 border border-sol-red/20 text-sol-red text-sm font-medium">
        <Radio className="w-3.5 h-3.5 animate-pulse" />LIVE DEMO
      </div>
      <h2 className="text-4xl font-bold text-sol-base03">Claude.md in Action</h2>
      <div className="max-w-lg text-center space-y-3 text-sol-base01">
        <p>1. Open Claude.md and add the git commit rule</p>
        <p>2. Quit and resume Claude Code</p>
        <p>3. Prompt: <code className="px-2 py-0.5 rounded bg-sol-base2 text-sol-violet text-sm border border-sol-base1/20">"make the report CBA light themed"</code></p>
        <p>4. Verify the auto-commit happened</p>
      </div>
    </motion.div>
  )
}

export function ClaudeMdSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-claudemd.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && <DRYAnalogy key="dry" />}
          {subSlide === 1 && <WhatIsClaudeMd key="what" />}
          {subSlide === 2 && <DemoBackground key="demo" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
