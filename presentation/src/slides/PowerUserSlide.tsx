import { motion } from 'framer-motion'
import type { SlideProps } from '../App'

const topics = [
  {
    icon: '🔄',
    title: 'Ralph Loop',
    description: 'Continuous agent improvement cycles',
    color: 'from-sol-blue to-sol-cyan',
  },
  {
    icon: '🎫',
    title: 'Issue Tracking & Agent Tools',
    description: 'JIRA, Linear, and MCP integrations',
    color: 'from-sol-cyan to-sol-green',
  },
  {
    icon: '🌳',
    title: 'Multiple Worktrees',
    description: 'Parallel agent work on isolated branches',
    color: 'from-sol-green to-sol-yellow',
  },
  {
    icon: '📐',
    title: 'Harness Engineering',
    description: 'The discipline of building agent scaffolding',
    color: 'from-cba-yellow to-sol-orange',
    highlight: true,
  },
  {
    icon: '📖',
    title: 'First-class Documentation',
    description: 'Making docs agent-readable and agent-writable',
    color: 'from-sol-orange to-sol-red',
  },
  {
    icon: '🏗️',
    title: 'Enforcing Code Architecture',
    description: 'Custom linters, architecture rules as hooks',
    color: 'from-sol-red to-sol-magenta',
  },
  {
    icon: '👥',
    title: 'Multi-agent Workflows',
    description: 'Reviewers, gardeners, and specialized agents',
    color: 'from-sol-magenta to-sol-violet',
  },
]

export function PowerUserSlide(_props: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl font-bold text-sol-base03 mb-2">
          Power User <span className="gradient-text">Teaser</span>
        </h2>
        <p className="text-sol-base00 text-lg">Where to go from here</p>
      </motion.div>

      <div className="grid grid-cols-4 gap-4 max-w-5xl w-full">
        {topics.map((topic, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.1 + i * 0.08,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`relative p-5 rounded-2xl border transition-all group hover:shadow-lg hover:-translate-y-1 ${
              topic.highlight
                ? 'bg-white/90 border-cba-yellow/40 cba-glow col-span-2'
                : 'bg-white/80 border-sol-base2 shadow-sm'
            }`}
          >
            {/* Gradient accent line */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${topic.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

            <div className="text-3xl mb-3">{topic.icon}</div>
            <h3 className="font-semibold text-sol-base03 mb-1 text-sm">{topic.title}</h3>
            <p className="text-xs text-sol-base01">{topic.description}</p>

            {topic.highlight && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-3 text-xs font-mono text-sol-base01 bg-sol-base2/60 rounded-lg px-3 py-2"
              >
                openai.com/index/harness-engineering/
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Thank you footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 text-center"
      >
        <p className="text-2xl font-bold text-sol-base03">
          Thank you!
        </p>
        <p className="text-sol-base01 mt-1">Questions?</p>
      </motion.div>
    </div>
  )
}
