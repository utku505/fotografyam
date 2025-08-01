'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Compass, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

const navigationItems = [
  {
    label: 'Ana Sayfa',
    href: '/',
    icon: Home,
  },
  {
    label: 'Ara',
    href: '/search',
    icon: Search,
  },
  {
    label: 'Keşfet',
    href: '/explore',
    icon: Compass,
  },
  {
    label: 'Bildirimler',
    href: '/notifications',
    icon: Heart,
  },
]

export function MobileNavigation() {
  const { user, profile } = useAuth()
  const pathname = usePathname()

  if (!user || !profile) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t safe-area-inset-bottom">
      <nav className="flex items-center justify-around px-1 sm:px-2 py-1 sm:py-2 max-w-md mx-auto">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Button
              key={item.href}
              variant="ghost"
              size="icon"
              className={cn(
                'h-11 w-11 sm:h-12 sm:w-12 flex-col gap-0.5 sm:gap-1 flex-shrink-0',
                isActive && 'text-primary'
              )}
              asChild
            >
              <Link href={item.href}>
                <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-[10px] sm:text-xs leading-tight">{item.label}</span>
              </Link>
            </Button>
          )
        })}

        {/* Profile */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            'h-11 w-11 sm:h-12 sm:w-12 flex-col gap-0.5 sm:gap-1 flex-shrink-0',
            pathname.startsWith('/profile') && 'text-primary'
          )}
          asChild
        >
          <Link href={`/profile/${profile.username}`}>
            <Avatar
              src={profile.avatar_url}
              alt={profile.full_name || profile.username}
              size="sm"
              className="h-5 w-5 sm:h-6 sm:w-6"
            />
            <span className="text-[10px] sm:text-xs leading-tight">Profil</span>
          </Link>
        </Button>
      </nav>
    </div>
  )
}