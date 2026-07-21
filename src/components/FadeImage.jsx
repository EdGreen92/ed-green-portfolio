import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function FadeImage({ src, alt, isInView = true, delay = 0, onLoad, style, className, onClick, ...props }) {
  const [loaded, setLoaded] = useState(false)
  const visible = loaded && isInView

  const handleLoad = (e) => {
    setLoaded(true)
    onLoad?.(e)
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={handleLoad}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={visible ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(6px)' }}
      transition={{ duration: 0.55, delay, ease }}
      style={style}
      className={className}
      onClick={onClick}
      {...props}
    />
  )
}
