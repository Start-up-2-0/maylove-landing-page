import { cn } from '@/lib/utils'

interface BrandLogoProps {
  variant?: 'horizontal' | 'symbol'
  className?: string
  alt?: string
}

export function BrandLogo({
  variant = 'horizontal',
  className,
  alt = 'MayLov',
}: BrandLogoProps) {
  if (variant === 'symbol') {
    return (
      <img
        src="/brand/maylov-symbol.png"
        alt={alt}
        className={cn('h-8 w-auto select-none object-contain', className)}
      />
    )
  }

  return (
    <span className="inline-flex items-center">
      <img
        src="/brand/maylov-logo.png"
        alt={alt}
        className={cn('h-8 w-auto select-none object-contain dark:hidden', className)}
      />
      <img
        src="/brand/maylov-logo-dark.png"
        alt={alt}
        className={cn('hidden h-8 w-auto select-none object-contain dark:block', className)}
      />
    </span>
  )
}
