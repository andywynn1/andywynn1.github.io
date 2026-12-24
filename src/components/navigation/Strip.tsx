import { motion } from 'motion/react'
import { asset } from '../shared/asset'
import type { NavItem } from '../../types/content'
import { morph } from '../../animations/timing'

/**
 * The photo and label inside a bar. The home bar and the page header both use
 * this with the same layoutId, so one turns into the other.
 */
export default function Strip({ item, flip, header = false }: { item: NavItem; flip: boolean; header?: boolean }) {
  const Label = header ? 'h1' : 'span'
  return (
    <motion.div layoutId={`strip-${item.id}`} transition={morph}
      className={`flex h-full w-full overflow-hidden bg-cream text-navy ${flip ? 'flex-row-reverse' : ''}`}>
      <motion.div layout transition={morph} className="relative min-w-0 flex-1 overflow-hidden bg-slate">
        <motion.img layout transition={morph} src={asset(item.image)} alt="" style={{ objectPosition: item.focus }}
          className="h-full w-full object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0" />
        <div className="absolute inset-0 bg-navy opacity-45 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
      </motion.div>
      <motion.div layout="position" transition={morph}
        className="flex w-[58%] shrink-0 flex-col justify-center px-4 text-left sm:w-80 sm:px-7">
        <Label tabIndex={header ? -1 : undefined} data-page-title={header || undefined}
          className="font-display text-3xl leading-none outline-none sm:text-5xl">
          {item.label}
        </Label>
        <span className="meta mt-2 text-coral">{item.note}</span>
      </motion.div>
    </motion.div>
  )
}
