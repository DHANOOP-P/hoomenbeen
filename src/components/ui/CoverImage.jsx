import { useState } from 'react'

export default function CoverImage({ src, alt, className = '', priority = false }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return <div className={`bg-charcoal ${className}`} role="img" aria-label={alt} />
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
