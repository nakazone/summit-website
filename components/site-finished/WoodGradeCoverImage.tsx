'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ImagePlaceholder } from '@/components/site-finished/ImagePlaceholder'

type WoodGradeCoverImageProps = {
  src: string
  alt: string
  label: string
}

export function WoodGradeCoverImage({ src, alt, label }: WoodGradeCoverImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <ImagePlaceholder label={label} className="rounded-t-2xl border-0 border-b border-primary-100 bg-bg-light" />
  }

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-t-2xl border-b border-primary-100 bg-bg-light">
      <Image
        src={src}
        alt={alt || label}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 25vw"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
