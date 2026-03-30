import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { WaitingSlide } from './slides/WaitingSlide'
import { OutlineSlide } from './slides/OutlineSlide'
import { IcebreakerSlide } from './slides/IcebreakerSlide'
import { LiveCodingSlide } from './slides/LiveCodingSlide'
import { ClaudeMdSlide } from './slides/ClaudeMdSlide'
import { AnatomySlide } from './slides/AnatomySlide'
import { SkillsSlide } from './slides/SkillsSlide'
import { BridgeSlide } from './slides/BridgeSlide'
import { HooksSlide } from './slides/HooksSlide'
import { PowerUserSlide } from './slides/PowerUserSlide'

export interface SlideProps {
  subSlide: number
}

interface SlideConfig {
  component: React.FC<SlideProps>
  subSlideCount: number
  label: string
}

const slides: SlideConfig[] = [
  { component: WaitingSlide, subSlideCount: 1, label: 'Welcome' },
  { component: OutlineSlide, subSlideCount: 8, label: 'Outline' },
  { component: IcebreakerSlide, subSlideCount: 4, label: 'Icebreaker' },
  { component: LiveCodingSlide, subSlideCount: 1, label: 'Live Coding' },
  { component: ClaudeMdSlide, subSlideCount: 3, label: 'Claude.md' },
  { component: AnatomySlide, subSlideCount: 4, label: 'Anatomy' },
  { component: SkillsSlide, subSlideCount: 3, label: 'Skills' },
  { component: BridgeSlide, subSlideCount: 4, label: 'Bridges' },
  { component: HooksSlide, subSlideCount: 4, label: 'Hooks' },
  { component: PowerUserSlide, subSlideCount: 1, label: 'Power User' },
]

const totalSubSlides = slides.reduce((sum, s) => sum + s.subSlideCount, 0)

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentSubSlide, setCurrentSubSlide] = useState(0)
  const [direction, setDirection] = useState(1)

  const advance = useCallback(() => {
    const slide = slides[currentSlide]
    if (currentSubSlide < slide.subSlideCount - 1) {
      setDirection(1)
      setCurrentSubSlide(s => s + 1)
    } else if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(s => s + 1)
      setCurrentSubSlide(0)
    }
  }, [currentSlide, currentSubSlide])

  const goBack = useCallback(() => {
    if (currentSubSlide > 0) {
      setDirection(-1)
      setCurrentSubSlide(s => s - 1)
    } else if (currentSlide > 0) {
      setDirection(-1)
      const prevSlide = slides[currentSlide - 1]
      setCurrentSlide(s => s - 1)
      setCurrentSubSlide(prevSlide.subSlideCount - 1)
    }
  }, [currentSlide, currentSubSlide])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault()
        advance()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        goBack()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [advance, goBack])

  const currentConfig = slides[currentSlide]
  const SlideComponent = currentConfig.component

  // Calculate global progress
  let progressSubSlides = 0
  for (let i = 0; i < currentSlide; i++) {
    progressSubSlides += slides[i].subSlideCount
  }
  progressSubSlides += currentSubSlide
  const progress = totalSubSlides > 1 ? progressSubSlides / (totalSubSlides - 1) : 0

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-sol-base3">
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      {/* Slide content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <SlideComponent subSlide={currentSubSlide} />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-sol-base2/50">
        <motion.div
          className="h-full bg-gradient-to-r from-cba-yellow to-cba-gold"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>

      {/* Slide indicator */}
      <div className="absolute bottom-3 right-6 flex items-center gap-2">
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={() => { setCurrentSlide(i); setCurrentSubSlide(0); setDirection(i > currentSlide ? 1 : -1) }}
            className="group relative"
            title={s.label}
          >
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === currentSlide
                  ? 'bg-cba-yellow scale-125'
                  : i < currentSlide
                    ? 'bg-sol-base1'
                    : 'bg-sol-base2'
              }`}
            />
          </button>
        ))}
        <span className="ml-3 text-xs font-mono text-sol-base1">
          {currentSlide + 1}/{slides.length}
        </span>
      </div>
    </div>
  )
}
