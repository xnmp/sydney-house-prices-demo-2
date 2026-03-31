import { motion, AnimatePresence } from 'framer-motion'
import type { SlideProps } from '../App'
import { SlideBackground } from '../components/SlideBackground'
import { Home, Bed, Bath, Ruler, Waves, TreePine, Wrench, DollarSign } from 'lucide-react'

interface HouseData {
  title: string
  location: string
  description: string
  features: { icon: typeof Home; label: string }[]
  image: string
  price: string
  priceSurprise: string
}

const houses: HouseData[] = [
  {
    title: 'Castle Hill Family Home',
    location: '37 Rondelay Drive, Castle Hill NSW 2154',
    description: 'Spacious 4-bedroom brick home with garage, landscaped garden, and generous living areas. Established neighbourhood in Sydney\u2019s Hills District.',
    features: [
      { icon: Bed, label: '4 Bed' },
      { icon: Bath, label: '2 Bath' },
      { icon: Ruler, label: '~650m\u00b2' },
      { icon: TreePine, label: 'Garden' },
    ],
    image: '/images/house-castle-hill.jpg',
    price: '$1,950,000',
    priceSurprise: 'Spacious 4-bed house, 40km from CBD \u2014 under $2M!',
  },
  {
    title: 'Mosman Apartment',
    location: '26/6 Hale Road, Mosman NSW 2088',
    description: 'Compact 1-bedroom apartment in one of Sydney\u2019s most exclusive harbourside suburbs. Walking distance to Balmoral Beach.',
    features: [
      { icon: Bed, label: '1 Bed' },
      { icon: Bath, label: '1 Bath' },
      { icon: Ruler, label: '~50m\u00b2' },
      { icon: Waves, label: 'Harbourside' },
    ],
    image: '/images/house-mosman.jpg',
    price: '$1,350,000',
    priceSurprise: '$1.35M for a one-bedroom apartment. The Mosman tax.',
  },
  {
    title: 'Newtown Cottage',
    location: '27 Camden Street, Newtown NSW 2042',
    description: 'Modest 1-bedroom cottage in the heart of the inner west. Original condition, on a quiet street near King Street\u2019s cafes and bars.',
    features: [
      { icon: Bed, label: '1 Bed' },
      { icon: Bath, label: '1 Bath' },
      { icon: Ruler, label: '~80m\u00b2' },
      { icon: Wrench, label: 'Original' },
    ],
    image: '/images/house-newtown.jpg',
    price: '$1,585,000',
    priceSurprise: '$1.6M for a 1-bed cottage. Sydney inner west is wild.',
  },
]

// Sub-slides: 0=title, 1=house1, 2=price1, 3=house2, 4=price2, 5=house3, 6=price3

function HouseCard({ house, showPrice }: { house: HouseData; showPrice: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl"
    >
      <div className="bg-white/80 rounded-2xl border border-sol-base2 shadow-xl overflow-hidden cba-glow">
        <div className="h-52 relative overflow-hidden bg-sol-base2">
          <img src={house.image} alt={house.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-sol-base03">{house.title}</h3>
          <p className="text-sol-base00 text-sm mt-1">{house.location}</p>
          <p className="text-sol-base01 mt-3">{house.description}</p>
          <div className="flex gap-3 mt-4">
            {house.features.map((feat, i) => {
              const Icon = feat.icon
              return (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sol-base2/60 text-sm font-medium text-sol-base01">
                  <Icon className="w-3.5 h-3.5" />{feat.label}
                </span>
              )
            })}
          </div>

          <AnimatePresence>
            {showPrice ? (
              <motion.div
                key="price"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 p-4 rounded-xl bg-cba-yellow/15 border border-cba-yellow/40"
              >
                <div className="flex items-center justify-center gap-3">
                  <DollarSign className="w-6 h-6 text-cba-gold" />
                  <span className="text-3xl font-extrabold text-sol-base03">{house.price}</span>
                </div>
                <p className="text-center text-sm text-sol-base01 mt-2">{house.priceSurprise}</p>
              </motion.div>
            ) : (
              <motion.div
                key="guess"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 p-4 rounded-xl bg-sol-base2/60 border border-sol-base2"
              >
                <p className="text-center font-semibold text-sol-base03">What do you think this sold for?</p>
                <p className="text-center text-sm text-sol-base00 mt-1">Submit your guess on Slido!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export function IcebreakerSlide({ subSlide }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 relative">
      <SlideBackground image="/images/bg-icebreaker.png" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {subSlide === 0 && (
            <motion.div key="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}
              className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
                <Home className="w-20 h-20 text-cba-gold mx-auto mb-6" strokeWidth={1.5} />
              </motion.div>
              <h2 className="text-5xl font-bold text-sol-base03 mb-4">House Price Guessing Game</h2>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="text-xl text-sol-base00">
                How well do you know the Sydney property market?
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                className="mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-cba-yellow/15 border border-cba-yellow/30 text-sol-base01">
                <div className="w-2 h-2 rounded-full bg-sol-green animate-pulse" />
                Join on Slido to submit your guesses
              </motion.div>
            </motion.div>
          )}
          {subSlide === 1 && <HouseCard key="h1" house={houses[0]} showPrice={false} />}
          {subSlide === 2 && <HouseCard key="h1p" house={houses[0]} showPrice={true} />}
          {subSlide === 3 && <HouseCard key="h2" house={houses[1]} showPrice={false} />}
          {subSlide === 4 && <HouseCard key="h2p" house={houses[1]} showPrice={true} />}
          {subSlide === 5 && <HouseCard key="h3" house={houses[2]} showPrice={false} />}
          {subSlide === 6 && <HouseCard key="h3p" house={houses[2]} showPrice={true} />}
        </AnimatePresence>
      </div>
    </div>
  )
}
