import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface TerminalLine {
  type: 'prompt' | 'thinking' | 'tool' | 'output' | 'success' | 'blank'
  text: string
  delay?: number // ms before this line appears
}

const DEMO_SEQUENCE: TerminalLine[] = [
  { type: 'prompt', text: '> Please analyze the sydney house prices dataset', delay: 0 },
  { type: 'thinking', text: '  Thinking...', delay: 800 },
  { type: 'output', text: '', delay: 1200 },
  { type: 'output', text: "  I'll analyze the Sydney house prices dataset.", delay: 1400 },
  { type: 'output', text: '  Let me start by reading the data...', delay: 1800 },
  { type: 'blank', text: '', delay: 2000 },
  { type: 'tool', text: '  Read  data/sydney_house_prices.csv', delay: 2200 },
  { type: 'success', text: '  ✓ Read 15,247 rows × 21 columns', delay: 2800 },
  { type: 'blank', text: '', delay: 3000 },
  { type: 'tool', text: '  Write  eda.py', delay: 3200 },
  { type: 'success', text: '  ✓ Created exploratory analysis script', delay: 3800 },
  { type: 'blank', text: '', delay: 4000 },
  { type: 'tool', text: '  Bash  python eda.py', delay: 4200 },
  { type: 'success', text: '  ✓ Generated 8 visualizations', delay: 5200 },
  { type: 'blank', text: '', delay: 5400 },
  { type: 'output', text: '  The analysis reveals several key findings:', delay: 5600 },
  { type: 'output', text: '  • Median house price: $1.24M', delay: 5900 },
  { type: 'output', text: '  • Strongest predictor: distance to CBD', delay: 6200 },
  { type: 'output', text: '  • Prices range from $350K to $8.5M', delay: 6500 },
  { type: 'blank', text: '', delay: 6800 },
  { type: 'prompt', text: '> git commit -m "Add EDA analysis"', delay: 7200 },
  { type: 'success', text: '  ✓ [main abc1234] Add EDA analysis', delay: 7800 },
  { type: 'blank', text: '', delay: 8000 },
  { type: 'prompt', text: '> Train a model to predict prices', delay: 8400 },
  { type: 'thinking', text: '  Thinking...', delay: 9000 },
  { type: 'output', text: '', delay: 9400 },
  { type: 'output', text: "  I'll build a LightGBM regression model.", delay: 9600 },
  { type: 'blank', text: '', delay: 9800 },
  { type: 'tool', text: '  Write  model.py', delay: 10000 },
  { type: 'success', text: '  ✓ Created model training script', delay: 10600 },
  { type: 'blank', text: '', delay: 10800 },
  { type: 'tool', text: '  Bash  python model.py', delay: 11000 },
  { type: 'success', text: '  ✓ R² = 0.847, MAE = $142,300', delay: 12000 },
  { type: 'blank', text: '', delay: 12200 },
  { type: 'output', text: '  Model trained successfully!', delay: 12400 },
  { type: 'output', text: '  Top features: bedrooms, bathrooms, land_size, distance_cbd', delay: 12700 },
  { type: 'blank', text: '', delay: 13000 },
  { type: 'prompt', text: '> git commit', delay: 13400 },
  { type: 'success', text: '  ✓ [main def5678] Add LightGBM price prediction model', delay: 14000 },
]

const CYCLE_DURATION = 15500 // ms before restart

const lineColors: Record<TerminalLine['type'], string> = {
  prompt: 'text-sol-green',
  thinking: 'text-sol-yellow animate-pulse',
  tool: 'text-sol-cyan',
  output: 'text-sol-base1',
  success: 'text-sol-green',
  blank: '',
}

export function TerminalAnimation({ className = '' }: { className?: string }) {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([])
  const [cycle, setCycle] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    setVisibleLines([])

    DEMO_SEQUENCE.forEach((line, i) => {
      const timer = setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
      }, line.delay ?? i * 300)
      timers.push(timer)
    })

    // Restart cycle
    const cycleTimer = setTimeout(() => {
      setCycle(c => c + 1)
    }, CYCLE_DURATION)
    timers.push(cycleTimer)

    return () => timers.forEach(clearTimeout)
  }, [cycle])

  // Auto-scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [visibleLines])

  return (
    <div className={`bg-sol-base03 rounded-xl overflow-hidden shadow-2xl border border-sol-base02 ${className}`}>
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-sol-base02 border-b border-sol-base03/50">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-sol-red/80" />
          <div className="w-3 h-3 rounded-full bg-sol-yellow/80" />
          <div className="w-3 h-3 rounded-full bg-sol-green/80" />
        </div>
        <span className="ml-2 text-xs font-mono text-sol-base1">claude code ~ sydney-house-prices</span>
      </div>

      {/* Terminal content */}
      <div ref={containerRef} className="p-4 font-mono text-sm leading-relaxed max-h-[70vh] overflow-y-auto">
        {visibleLines.map((line, i) => (
          <motion.div
            key={`${cycle}-${i}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            className={`${lineColors[line.type]} ${line.type === 'blank' ? 'h-2' : ''}`}
          >
            {line.type === 'tool' && (
              <span className="inline-flex items-center mr-1">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sol-cyan/15 text-sol-cyan mr-1">
                  {line.text.trim().split('  ')[0]}
                </span>
                <span className="text-sol-base1">{line.text.trim().split('  ').slice(1).join('  ')}</span>
              </span>
            )}
            {line.type === 'prompt' && (
              <span>
                <span className="text-sol-violet font-bold">{'>'}</span>
                <span className="text-sol-base3">{line.text.slice(1)}</span>
              </span>
            )}
            {line.type === 'thinking' && (
              <span className="text-sol-yellow">
                <span className="inline-block animate-spin mr-1">⠋</span>
                Thinking...
              </span>
            )}
            {line.type !== 'tool' && line.type !== 'prompt' && line.type !== 'thinking' && line.text}
          </motion.div>
        ))}

        {/* Blinking cursor */}
        <span className="cursor-blink text-sol-base3 font-bold">▊</span>
      </div>
    </div>
  )
}
