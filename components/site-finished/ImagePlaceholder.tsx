type ImagePlaceholderProps = {
  label: string
  className?: string
}

/** Styled fallback when a local wood image is missing or fails to load. */
export function ImagePlaceholder({ label, className = '' }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex h-full min-h-[120px] w-full items-center justify-center border border-primary-100 bg-primary-50 p-4 text-center font-sans text-sm font-semibold leading-snug text-primary ${className}`}
      role="img"
      aria-label={label}
    >
      {label}
    </div>
  )
}
