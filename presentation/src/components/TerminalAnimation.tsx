import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

interface TerminalLine {
  type: 'prompt' | 'thinking' | 'tool' | 'output' | 'success' | 'blank'
  text: string
  delay: number
}

const SEQUENCE: TerminalLine[] = [
  { type: 'prompt', text: '> Please analyze the sydney house prices dataset', delay: 0 },
  { type: 'thinking', text: '  Thinking...', delay: 800 },
  { type: 'output', text: "  I'll analyze the Sydney house prices dataset. Let me start by reading the data...", delay: 1400 },
  { type: 'blank', text: '', delay: 1600 },
  { type: 'tool', text: 'Read|data/sydney_house_prices.csv', delay: 1800 },
  { type: 'success', text: '  \u2713 Read 15,247 rows \u00d7 21 columns', delay: 2400 },
  { type: 'blank', text: '', delay: 2600 },
  { type: 'tool', text: 'Write|eda.py', delay: 2800 },
  { type: 'success', text: '  \u2713 Created exploratory analysis script', delay: 3400 },
  { type: 'blank', text: '', delay: 3600 },
  { type: 'tool', text: 'Bash|python eda.py', delay: 3800 },
  { type: 'success', text: '  \u2713 Generated 8 visualizations', delay: 4800 },
  { type: 'blank', text: '', delay: 5000 },
  { type: 'output', text: '  The analysis reveals several key findings:', delay: 5200 },
  { type: 'output', text: '  \u2022 Median house price: $1.24M', delay: 5500 },
  { type: 'output', text: '  \u2022 Strongest predictor: distance to CBD', delay: 5800 },
  { type: 'output', text: '  \u2022 Prices range from $350K to $8.5M', delay: 6100 },
  { type: 'blank', text: '', delay: 6400 },
  { type: 'prompt', text: '> git commit -m "Add EDA analysis"', delay: 6800 },
  { type: 'success', text: '  \u2713 [main abc1234] Add EDA analysis', delay: 7400 },
  { type: 'blank', text: '', delay: 7600 },
  { type: 'prompt', text: '> Train a model to predict prices', delay: 8000 },
  { type: 'thinking', text: '  Thinking...', delay: 8600 },
  { type: 'output', text: "  I'll build a LightGBM regression model with k-fold cross validation.", delay: 9200 },
  { type: 'blank', text: '', delay: 9400 },
  { type: 'tool', text: 'Write|model.py', delay: 9600 },
  { type: 'success', text: '  \u2713 Created model training script', delay: 10200 },
  { type: 'blank', text: '', delay: 10400 },
  { type: 'tool', text: 'Bash|python model.py', delay: 10600 },
  { type: 'success', text: '  \u2713 R\u00b2 = 0.847, MAE = $142,300', delay: 11600 },
  { type: 'blank', text: '', delay: 11800 },
  { type: 'output', text: '  Model trained successfully! Top features: bedrooms, bathrooms, distance_cbd', delay: 12000 },
  { type: 'blank', text: '', delay: 12200 },
  { type: 'prompt', text: '> git commit', delay: 12600 },
  { type: 'success', text: '  \u2713 [main def5678] Add LightGBM price prediction model', delay: 13200 },
]

const SEQUENCE_DURATION = 14500
const MAX_LINES = 100

export function TerminalAnimation({ className = '' }: { className?: string }) {
  const [allLines, setAllLines] = useState<TerminalLine[]>([])
  const [cycle, setCycle] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([])

  const startCycle = useCallback((cycleNum: number) => {
    timerRefs.current.forEach(clearTimeout)
    timerRefs.current = []

    SEQUENCE.forEach((line) => {
      const timer = setTimeout(() => {
        setAllLines(prev => {
          const next = [...prev, line]
          // Trim to MAX_LINES to prevent unbounded growth
          return next.length > MAX_LINES ? next.slice(next.length - MAX_LINES) : next
        })
      }, line.delay)
      timerRefs.current.push(timer)
    })

    const cycleTimer = setTimeout(() => {
      setCycle(cycleNum + 1)
    }, SEQUENCE_DURATION)
    timerRefs.current.push(cycleTimer)
  }, [])

  useEffect(() => {
    if (cycle === 0) {
      setAllLines([])
    }
    startCycle(cycle)
    return () => timerRefs.current.forEach(clearTimeout)
  }, [cycle, startCycle])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [allLines])

  return (
    <div className={`rounded-xl overflow-hidden border border-sol-base1/30 bg-sol-base2 ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2.5 bg-sol-base3 border-b border-sol-base1/20">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-sol-red/70" />
          <div className="w-3 h-3 rounded-full bg-sol-yellow/70" />
          <div className="w-3 h-3 rounded-full bg-sol-green/70" />
        </div>
        <span className="ml-2 text-xs font-mono text-sol-base01">claude code ~ sydney-house-prices</span>
      </div>
      <div
        ref={containerRef}
        className="p-4 font-mono text-sm leading-relaxed h-[420px] overflow-y-auto bg-sol-base2"
      >
        {allLines.map((line, i) => (
          <motion.div
            key={`${cycle}-${i}-${allLines.length}`}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.12 }}
            className={line.type === 'blank' ? 'h-2' : ''}
          >
            {line.type === 'tool' && (() => {
              const [cmd, arg] = line.text.split('|')
              return (
                <span className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sol-cyan/15 text-sol-cyan">
                    {cmd}
                  </span>
                  <span className="text-sol-base01">{arg}</span>
                </span>
              )
            })()}
            {line.type === 'prompt' && (
              <span>
                <span className="text-sol-violet font-bold">{'>'}</span>
                <span className="text-sol-base03 font-medium">{line.text.slice(1)}</span>
              </span>
            )}
            {line.type === 'thinking' && (
              <span className="text-sol-yellow">
                <span className="inline-block animate-spin mr-1">{'\u280B'}</span>
                Thinking...
              </span>
            )}
            {line.type === 'success' && <span className="text-sol-green">{line.text}</span>}
            {line.type === 'output' && <span className="text-sol-base01">{line.text}</span>}
          </motion.div>
        ))}
        <span className="cursor-blink text-sol-violet font-bold">{'\u2588'}</span>
      </div>
    </div>
  )
}
