import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/navigation/Header'
import About from './pages/About'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import ProjectDetail from './pages/ProjectDetail'

export default function App() {
  const location = useLocation()
  const first = useRef(true)

  // Move to the top and focus the new page's title after each navigation.
  useEffect(() => {
    if (!location.pathname.startsWith('/portfolio/')) document.title = "Andrew's Archive"
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    const titles = document.querySelectorAll<HTMLElement>('[data-page-title]')
    titles[titles.length - 1]?.focus({ preventScroll: true })
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-navy text-ivory">
      <Header />
      <LayoutGroup>
        <div className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={location.pathname} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="w-full">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:slug" element={<ProjectDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
        </div>
      </LayoutGroup>
      </div>
    </MotionConfig>
  )
}
