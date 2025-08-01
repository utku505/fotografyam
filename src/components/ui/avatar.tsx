'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { User } from 'lucide-react'

interface AvatarProps {
  src?: string | null
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  fallback?: React.ReactNode
}

const sizeClasses = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-16 w-16',
}

const iconSizeClasses = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
}

export function Avatar({
  src,
  alt = '',
  size = 'md',
  className,
  fallback,
}: AvatarProps) {
  const [imageError, setImageError] = React.useState(false)
  const [imageLoaded, setImageLoaded] = React.useState(false)

  React.useEffect(() => {
    setImageError(false)
    setImageLoaded(false)
  }, [src])

  const showFallback = !src || imageError || !imageLoaded

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-muted',
        sizeClasses[size],
        className
      )}
    >
      {src && !imageError && (
        <img
          src={src}
          alt={alt}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-200',
            imageLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      )}
      
      {showFallback && (
        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
          {fallback || (
            <User className={iconSizeClasses[size]} />
          )}
        </div>
      )}
      
      {!imageLoaded && src && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className={cn('animate-pulse rounded-full bg-muted-foreground/20', sizeClasses[size])} />
        </div>
      )}
    </div>
  )
}