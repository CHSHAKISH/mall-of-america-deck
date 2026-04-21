import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Fade + slide up animation wrapper for any content.
 * Triggers when the element scrolls into view.
 */
export default function AnimateIn({
  children,
  delay = 0,
  direction = 'up',
  distance = 40,
  className = '',
  once = true,
  style = {},
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-60px' })

  const dirMap = {
    up:    { y: distance },
    down:  { y: -distance },
    left:  { x: distance },
    right: { x: -distance },
    scale: { scale: 0.9 },
    fade:  {},
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ height: '100%', ...style }}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={isInView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
