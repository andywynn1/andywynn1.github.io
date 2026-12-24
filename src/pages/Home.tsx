import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Strip from '../components/navigation/Strip'
import { navigation } from '../data'
import { EASE } from '../animations/timing'

export default function Home() {
  return (
    <main className="flex min-h-[calc(100svh-3.5rem)] flex-col gap-6 overflow-hidden p-4 sm:p-8 lg:flex-row lg:items-center">
      {/* Beside the bars on wide screens, under them on narrow ones. */}
      <h1 tabIndex={-1} data-page-title
        className="order-last font-display text-6xl leading-[0.95] outline-none sm:text-8xl lg:order-none lg:shrink-0 lg:text-[min(7vw,7rem)]">
        Andrew<br />Nguyen
      </h1>

      <nav aria-label="Sections" className="flex flex-1 flex-col justify-center gap-3 self-stretch sm:gap-4">
        {navigation.map((item, i) => {
          const flip = i % 2 === 1
          return (
            <motion.div key={item.id} initial={{ x: flip ? '-60%' : '60%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.08 * i, ease: EASE }}
              className={`w-full lg:w-[86%] ${flip ? 'lg:self-end' : 'lg:self-start'}`}>
              <Link to={item.path}
                className={`group block h-28 transition-[height,margin] duration-300 hover:h-40 focus-visible:h-40 sm:h-[16svh] sm:hover:h-[22svh] sm:focus-visible:h-[22svh] ${flip ? 'lg:hover:-ml-[8%] lg:focus-visible:-ml-[8%]' : 'lg:hover:-mr-[8%] lg:focus-visible:-mr-[8%]'}`}>
                <Strip item={item} flip={flip} />
              </Link>
            </motion.div>
          )
        })}
      </nav>

    </main>
  )
}
