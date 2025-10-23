import { motion } from 'framer-motion'

// Reusable animated section component
const AnimatedSection = ({ children, animation = 'fadeIn', delay = 0, className = '' }) => {
  const animations = {
    fadeIn: {
      hidden: { opacity: 0, y: 15 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }
      }
    },
    slideLeft: {
      hidden: { opacity: 0, x: -40 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }
      }
    },
    slideRight: {
      hidden: { opacity: 0, x: 40 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }
      }
    },
    slideUp: {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }
      }
    },
    scale: {
      hidden: { opacity: 0, scale: 0.9 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }
      }
    }
  }

  return (
    <motion.div
      className={className}
      variants={animations[animation]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px", amount: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection

