import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { Home, Bed, Bath, Ruler, Waves, TreePine, Wrench } from 'lucide-react'

interface HouseCard {
  title: string
  location: string
  description: string
  features: { icon: typeof Home; label: string }[]
  image: string
  fallbackGradient: string
  price: string
}

const houses: HouseCard[] = [
  {
    title: 'Castle Hill Mansion',
    location: '142B Castle Hill Road, Castle Hill NSW 2154',
    description: '6-bedroom luxury home on 2,000m\u00b2 with mosaic-tiled heated pool, tennis court, gym, and 6-car garage. Views to the Blue Mountains.',
    features: [
      { icon: Bed, label: '6 Bed' },
      { icon: Bath, label: '4 Bath' },
      { icon: Ruler, label: '2,000m\u00b2' },
      { icon: TreePine, label: 'Pool + Tennis' },
    ],
    image: '/images/house-castle-hill.png',
    fallbackGradient: 'from-sol-blue/15 via-sol-cyan/8 to-sol-green/15',
    price: '$3,400,000',
  },
  {
    title: 'Mosman Apartment',
    location: '13/114 Spit Road, Mosman NSW 2088',
    description: 'Compact 1-bedroom apartment near Balmoral Beach. Walking distance to shops and ferry. Harbour area living at entry level.',
    features: [
      { icon: Bed, label: '1 Bed' },
      { icon: Bath, label: '1 Bath' },
      { icon: Ruler, label: '~45m\u00b2' },
      { icon: Waves, label: 'Near harbour' },
    ],
    image: '/images/house-mosman.png',
    fallbackGradient: 'from-sol-cyan/15 via-sol-blue/8 to-sol-violet/15',
    price: '$680,000',
  },
  {
    title: 'Newtown Terrace',
    location: 'Camden Street, Newtown NSW 2042',
    description: 'Stripped-down Victorian terrace needing full renovation. No functioning roof when sold. Original period features beneath the decay.',
    features: [
      { icon: Bed, label: '2 Bed' },
      { icon: Bath, label: '1 Bath' },
      { icon: Ruler, label: '~95m\u00b2' },
      { icon: Wrench, label: 'Fixer-upper' },
    ],
    image: '/images/house-newtown.png',
    fallbackGradient: 'from-sol-orange/15 via-sol-yellow/8 to-sol-red/15',
    price: '$1,640,000',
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
        {/* Property image */}
        <div className="h-56 relative overflow-hidden">
          <img
            src={house.image}
            alt={house.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const el = e.target as HTMLImageElement
              el.style.display = 'none'
              el.parentElement!.classList.add('bg-gradient-to-br', ...house.fallbackGradient.split(' '))
            }}
          />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-sol-base01 flex items-center gap-1.5">
            <Home className="w-3 h-3" />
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
            {house.features.map((feat, i) => {
              const Icon = feat.icon
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sol-base2/60 text-sm font-medium text-sol-base01"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {feat.label}
                </motion.span>
              )
            })}
          </div>

          {/* Guess prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-4 rounded-xl bg-cba-yellow/10 border border-cba-yellow/30"
          >
            <p className="text-center font-semibold text-sol-base03">
              What do you think this sold for?
            </p>
            <p className="text-center text-sm text-sol-base00 mt-1">
              Submit your guess on Slido!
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
              className="mb-6"
            >
              <Home className="w-20 h-20 text-cba-gold mx-auto" strokeWidth={1.5} />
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
              className="mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-cba-yellow/15 border border-cba-yellow/30 text-sol-base01"
            >
              <div className="w-2 h-2 rounded-full bg-sol-green animate-pulse" />
              Join on Slido to submit your guesses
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
