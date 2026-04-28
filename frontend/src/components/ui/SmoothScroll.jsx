import React, { useRef, useState, useCallback, useLayoutEffect, useEffect } from "react"
import {
  useScroll,
  useTransform,
  useSpring,
  motion
} from "framer-motion"

const SmoothScroll = ({ children }) => {
  const scrollRef = useRef(null)
  const [pageHeight, setPageHeight] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const resizePageHeight = useCallback((entries) => {
    for (let entry of entries) {
      setPageHeight(entry.contentRect.height)
    }
  }, [])

  useLayoutEffect(() => {
    if (isMobile) return
    const resizeObserver = new window.ResizeObserver((entries) =>
      resizePageHeight(entries)
    )
    scrollRef && scrollRef.current && resizeObserver.observe(scrollRef.current)
    return () => resizeObserver.disconnect()
  }, [scrollRef, resizePageHeight, isMobile])

  const { scrollY } = useScroll()
  const transform = useTransform(scrollY, [0, pageHeight], [0, -pageHeight])
  
  // Tighter physics for a more 'linear and smooth' feel
  const physics = { damping: 40, mass: 1, stiffness: 300 }
  const spring = useSpring(transform, physics)

  // On mobile, just render standard scrolling content
  if (isMobile) {
    return <div className="relative w-full">{children}</div>
  }

  return (
    <>
      <motion.div
        ref={scrollRef}
        style={{ y: spring }}
        className="fixed top-0 left-0 w-full overflow-hidden will-change-transform"
      >
        {children}
      </motion.div>
      <div style={{ height: pageHeight }} />
    </>
  )
}

export default SmoothScroll
