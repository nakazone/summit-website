import Link from 'next/link'
import { cn } from '@/lib/utils'

interface CTAProps {
  href?: string
  onClick?: () => void
  /** primary = beige filled · secondary = outline (light bg) · outline-dark = glass on dark bg */
  variant?: 'primary' | 'secondary' | 'outline-dark'
  size?: 'default' | 'sm'
  className?: string
  children: React.ReactNode
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const variantClasses = {
  primary: 'cta-button',
  secondary: 'cta-button-secondary',
  'outline-dark': 'cta-button-outline-dark',
} as const

export function CTA({
  href,
  onClick,
  variant = 'primary',
  size = 'default',
  className,
  children,
  disabled,
  type = 'button',
}: CTAProps) {
  const classes = cn(
    variantClasses[variant],
    size === 'sm' && 'cta-button-sm',
    className,
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
