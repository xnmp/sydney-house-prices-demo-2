import { motion } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import { RefreshCw, TicketCheck, GitFork, Hammer, BookOpen, Blocks, Users, ExternalLink } from 'lucide-react'

const topics = [
  {
    Icon: RefreshCw,
    title: 'Ralph Loop',
    description: 'Continuous agent improvement cycles',
    color: 'text-sol-blue',
    bg: 'bg-sol-blue/10',
  },
  {
    Icon: TicketCheck,
    title: 'Issue Tracking & Agent Tools',
    description: 'JIRA, Linear, and MCP integrations',
    color: 'text-sol-cyan',
    bg: 'bg-sol-cyan/10',
  },
  {
    Icon: GitFork,
    title: 'Multiple Worktrees',
    description: 'Parallel agent work on isolated branches',
    color: 'text-sol-green',
    bg: 'bg-sol-green/10',
  },
  {
    Icon: Hammer,
    title: 'Harness Engineering',
    description: 'The discipline of building agent scaffolding',
    color: 'text-cba-gold',
    bg: 'bg-cba-yellow/10',
    highlight: true,
  },
  {
    Icon: BookOpen,
    title: 'First-class Documentation',
    description: 'Making docs agent-readable and agent-writable',
    color: 'text-sol-orange',
    bg: 'bg-sol-orange/10',
  },
  {
    Icon: Blocks,
    title: 'Enforcing Code Architecture',
    description: 'Custom linters, architecture rules as hooks',
    color: 'text-sol-red',
    bg: 'bg-sol-red/10',
  },
  {
    Icon: Users,
    title: 'Multi-agent Workflows',
    description: 'Reviewers, gardeners, and specialized agents',
    color: 'text-sol-violet',
    bg: 'bg-sol-violet/10',
  },
]

export function PowerUserSlide(_props: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-power.png" />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-sol-base03 mb-2">
          Down the <span className="gradient-text">Rabbit Hole</span>...
        </h2>
        <p className="text-sol-base00 text-lg">Where to go from here</p>
      </motion.div>

      <div className="flex gap-6 w-full max-w-5xl">
        {/* Left column: topic cards */}
        <div className="flex-1 grid grid-cols-2 gap-3">
          {topics.map((topic, i) => {
            const Icon = topic.Icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`relative p-4 rounded-xl border transition-all group hover:shadow-md hover:-translate-y-0.5 ${
                  topic.highlight
                    ? 'bg-white/90 border-cba-yellow/40 cba-glow col-span-2'
                    : 'bg-white/70 border-sol-base2'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`shrink-0 w-9 h-9 rounded-lg ${topic.bg} flex items-center justify-center`}>
                    <Icon className={`w-4.5 h-4.5 ${topic.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sol-base03 text-sm">{topic.title}</h3>
                    <p className="text-xs text-sol-base01">{topic.description}</p>
                  </div>
                </div>

                {topic.highlight && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-3 text-xs font-mono text-sol-base01 bg-sol-base2/60 rounded-lg px-3 py-2 flex items-center gap-2"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    openai.com/index/harness-engineering/
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Right column: illustration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="w-56 shrink-0 flex flex-col gap-4"
        >
          <img
            src="/images/slide-power.png"
            alt=""
            className="w-full rounded-2xl border border-sol-base2 shadow-lg"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        </motion.div>
      </div>

      {/* Thank you */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center"
      >
        <p className="text-2xl font-bold text-sol-base03">Thank you!</p>
        <p className="text-sol-base01 mt-1">Questions?</p>
      </motion.div>
    </div>
  )
}
