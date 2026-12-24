import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import Strip from '../navigation/Strip'
import { navigation } from '../../data'

export default function SectionPage({ id, children }: { id: string; children: ReactNode }) {
  const index = navigation.findIndex((n) => n.id === id)
  return (
    <div>
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-4">
        <div className="h-32 bg-navy p-2 sm:h-44">
          <Strip item={navigation[index]} flip={index % 2 === 1} header />
        </div>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }} className="mt-8">
          {children}
        </motion.div>
      </main>
    </div>
  )
}
