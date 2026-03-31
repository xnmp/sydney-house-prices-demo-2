import { motion } from 'framer-motion'

export function SlideBackground({ image }: { image: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.55 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 pointer-events-none z-0"
    >
      <img
        src={image}
        alt=""
        className="w-full h-full object-cover"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
      />
    </motion.div>
  )
}
