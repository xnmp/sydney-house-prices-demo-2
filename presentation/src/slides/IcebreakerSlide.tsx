import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'

interface HouseCard {
  title: string
  location: string
  description: string
  features: string[]
  imageGradient: string
  emoji: string
}

const houses: HouseCard[] = [
  {
    title: 'Castle Hill McMansion',
    location: 'Castle Hill, NSW 2154',
    description: '5-bedroom luxury home on 850m² with pool, home cinema, and triple garage.',
    features: ['5 Bed', '4 Bath', '850m²', 'Pool'],
    imageGradient: 'from-sol-blue/20 via-sol-cyan/10 to-sol-green/20',
    emoji: '🏰',
  },
  {
    title: 'Mosman Studio',
    location: 'Mosman, NSW 2088',
    description: 'Compact studio apartment with harbour glimpses. Walking distance to Balmoral Beach.',
    features: ['Studio', '1 Bath', '32m²', 'Views'],
    imageGradient: 'from-sol-cyan/20 via-sol-blue/10 to-sol-violet/20',
    emoji: '🌊',
  },
  {
    title: 'Newtown Terrace',
    location: 'Newtown, NSW 2042',
    description: 'Run-down Victorian terrace needing full renovation. Original features intact.',
    features: ['2 Bed', '1 Bath', '95m²', 'Fixer-upper'],
    imageGradient: 'from-sol-orange/20 via-sol-yellow/10 to-sol-red/20',
    emoji: '🏚️',
  },
]

function HouseCardComponent({ house, index }: { house: HouseCard; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl"
    >
      <div className="bg-white/80 rounded-2xl border border-sol-base2 shadow-xl overflow-hidden cba-glow">
        {/* Image placeholder */}
        <div className={`h-56 bg-gradient-to-br ${house.imageGradient} flex items-center justify-center relative`}>
          <span className="text-8xl">{house.emoji}</span>
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-sol-base01">
            Property #{index + 1}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-sol-base03">{house.title}</h3>
          <p className="text-sol-base00 text-sm mt-1">{house.location}</p>
          <p className="text-sol-base01 mt-3">{house.description}</p>

          {/* Features */}
          <div className="flex gap-3 mt-4">
            {house.features.map((feat, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="px-3 py-1 rounded-lg bg-sol-base2/60 text-sm font-medium text-sol-base01"
              >
                {feat}
              </motion.span>
            ))}
          </div>

          {/* Price guess prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-4 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30"
          >
            <p className="text-center font-semibold text-sol-base03">
              💰 What do you think this sold for?
            </p>
            <p className="text-center text-sm text-sol-base00 mt-1">
              Submit your guess in the chat!
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export function IcebreakerSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16">
      <AnimatePresence mode="wait">
        {subSlide === 0 && (
          <motion.div
            key="title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="text-7xl mb-6"
            >
              🏠
            </motion.div>
            <h2 className="text-5xl font-bold text-sol-base03 mb-4">
              House Price Guessing Game
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-sol-base00"
            >
              How well do you know the Sydney property market?
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cba-yellow/15 border border-cba-yellow/30 text-sol-base01"
            >
              <span className="animate-pulse">📱</span>
              Join at the URL in the chat to submit your guesses
            </motion.div>
          </motion.div>
        )}

        {subSlide >= 1 && subSlide <= 3 && (
          <HouseCardComponent
            key={`house-${subSlide}`}
            house={houses[subSlide - 1]}
            index={subSlide}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
