import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

const SHOW_AFTER = 400 // px scrolled before the button appears

export default function BackToTopButton() {
  const { scrollY, scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)

  // Covers pages opened or refreshed part-way down
  useEffect(() => {
    setVisible(window.scrollY > SHOW_AFTER)
  }, [])

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > SHOW_AFTER))

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="floating-back-top"
          >
            <svg className="floating-progress-ring" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="22" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                stroke="#ffc1ac"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp size={21} aria-hidden="true" className='up' />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        className="floating-whatsapp"
        href="https://wa.me/?text=Hi%20social365%2C%20I%27d%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FontAwesomeIcon icon={faWhatsapp} size="xl" />
      </a>
    </div>
  )
}