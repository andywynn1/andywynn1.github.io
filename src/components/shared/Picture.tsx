import { useState } from 'react'
import { asset } from './asset'

interface Props { src: string; alt: string; fallback: string; className?: string
  /** "contain" shows the whole image, for logos. */
  fit?: 'cover' | 'contain'; position?: string
}

/** An image that shows a labelled tile when the path is empty or broken. */
export default function Picture({ src, alt, fallback, className = '', fit = 'cover', position }: Props) {
  const [failed, setFailed] = useState('')
  if (!src || failed === src) {
    return (
      <div className={`meta flex items-center justify-center bg-slate p-3 text-center text-white ${className}`}>
        {fallback}
      </div>
    )
  }
  return (
    <img src={asset(src)} alt={alt} loading="lazy" onError={() => setFailed(src)}
      style={{ objectPosition: position }}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`} />
  )
}
